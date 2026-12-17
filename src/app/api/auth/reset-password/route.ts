import { NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { rateLimit, resetRateLimit, getClientIp } from '@/lib/rate-limit'
import { hashResetToken, safeEqualHex } from '@/lib/password-reset'

const Schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
  token: z.string().regex(/^[a-f0-9]{64}$/),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain uppercase, lowercase and number'
    ),
})

const INVALID_LINK =
  'This reset link is invalid or has expired. Please request a new one.'

export async function POST(req: Request) {
  const ip = getClientIp(req)
  const limit = await rateLimit(`reset-ip:${ip}`, 10, 15 * 60)
  if (!limit.success) {
    return NextResponse.json(
      { error: 'Too many attempts. Please try again later.' },
      { status: 429 }
    )
  }

  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 })
  }

  const parsed = Schema.safeParse(body)
  if (!parsed.success) {
    const pwIssue = parsed.error.issues.find((i) => i.path[0] === 'password')
    return NextResponse.json(
      { error: pwIssue?.message ?? INVALID_LINK },
      { status: 400 }
    )
  }
  const { email, token, password } = parsed.data

  try {
    await connectDB()
    const user = await User.findOne({ email }).select(
      '+resetPasswordToken +resetPasswordExpires'
    )

    const valid =
      !!user &&
      !!user.resetPasswordToken &&
      !!user.resetPasswordExpires &&
      user.resetPasswordExpires.getTime() > Date.now() &&
      safeEqualHex(user.resetPasswordToken, hashResetToken(token))

    if (!user || !valid) {
      return NextResponse.json({ error: INVALID_LINK }, { status: 400 })
    }

    // pre-save hook নিজেই bcrypt দিয়ে হ্যাশ করবে
    user.password = password
    user.resetPasswordToken = undefined
    user.resetPasswordExpires = undefined
    await user.save()

    // নতুন পাসওয়ার্ডে সাথে সাথে লগইন যেন আটকে না যায়
    await resetRateLimit(`login:${ip}:${email}`)

    return NextResponse.json({
      success: true,
      message: 'Your password has been reset. You can sign in now.',
    })
  } catch (err) {
    console.error('[RESET_PASSWORD]', err)
    return NextResponse.json(
      { error: 'Something went wrong. Please try again.' },
      { status: 500 }
    )
  }
}
