import { NextResponse } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { rateLimit, getClientIp } from '@/lib/rate-limit'
import { sendPasswordResetEmail } from '@/lib/email'
import { createResetToken, RESET_TOKEN_TTL_MINUTES } from '@/lib/password-reset'
import { SITE_URL } from '@/lib/site'

const Schema = z.object({
  email: z.string().trim().toLowerCase().email().max(254),
})

// 🔒 সবসময় একই উত্তর — কোন ইমেইলে অ্যাকাউন্ট আছে সেটা বাইরের কেউ জানতে পারবে না
const GENERIC_OK = {
  success: true,
  message:
    'If an account exists for that email, we have sent a password reset link.',
}

export async function POST(req: Request) {
  const ip = getClientIp(req)

  // IP প্রতি ১৫ মিনিটে ১০ বার
  const ipLimit = await rateLimit(`forgot-ip:${ip}`, 10, 15 * 60)
  if (!ipLimit.success) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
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
    return NextResponse.json(
      { error: 'Please enter a valid email' },
      { status: 400 }
    )
  }
  const { email } = parsed.data

  // একই ইমেইলে ঘণ্টায় ৩টার বেশি মেইল নয় (কারো ইনবক্স স্প্যাম করা ঠেকাতে)।
  // লিমিট পার হলেও একই সাধারণ উত্তর দেওয়া হয়।
  const emailLimit = await rateLimit(`forgot-email:${email}`, 3, 60 * 60)
  if (!emailLimit.success) return NextResponse.json(GENERIC_OK)

  try {
    await connectDB()
    const user = await User.findOne({ email })

    if (user) {
      const { token, hash, expires } = createResetToken()
      user.resetPasswordToken = hash
      user.resetPasswordExpires = expires
      await user.save({ validateBeforeSave: false })

      const resetUrl = `${SITE_URL}/reset-password?token=${token}&email=${encodeURIComponent(email)}`

      try {
        await sendPasswordResetEmail(
          email,
          user.name ?? '',
          resetUrl,
          RESET_TOKEN_TTL_MINUTES
        )
      } catch (err) {
        console.error('[FORGOT_PASSWORD] email failed:', err)
      }
    }
  } catch (err) {
    console.error('[FORGOT_PASSWORD]', err)
  }

  return NextResponse.json(GENERIC_OK)
}
