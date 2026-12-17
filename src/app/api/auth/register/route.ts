import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { z } from 'zod'
import connectDB from '@/lib/mongodb'
import User from '@/models/User'
import { rateLimit, getClientIp } from '@/lib/rate-limit'

// ✅ সার্ভারেও একই নিয়ম — ব্রাউজারের ফর্ম এড়িয়ে সরাসরি API ডাকলেও আটকাবে
const RegisterSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters').max(50),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .email('Please enter a valid email')
    .max(254),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .max(128, 'Password is too long')
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/,
      'Password must contain uppercase, lowercase and number'
    ),
})

export async function POST(req: NextRequest) {
  // Rate limit: IP প্রতি ঘণ্টায় ৫টা রেজিস্ট্রেশন
  // (x-forwarded-for সরাসরি না পড়ে getClientIp — যেটা আসল ক্লায়েন্ট IP নেয়)
  const ip = getClientIp(req)
  const limit = await rateLimit(`register:${ip}`, 5, 3600)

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

  const parsed = RegisterSchema.safeParse(body)
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message ?? 'Invalid details' },
      { status: 400 }
    )
  }
  const { name, email, password } = parsed.data

  try {
    await connectDB()

    // email আগেই lowercase করা — "A@x.com" আর "a@x.com" একই অ্যাকাউন্ট
    const existing = await User.findOne({ email })
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 400 }
      )
    }

    const user = await User.create({ name, email, password, role: 'user' })

    return NextResponse.json({
      success: true,
      user: {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
      },
    })
  } catch (err) {
    // দুইজন একসাথে একই ইমেইলে রেজিস্টার করলে unique index-এর error
    if ((err as { code?: number })?.code === 11000) {
      return NextResponse.json(
        { error: 'An account with this email already exists' },
        { status: 400 }
      )
    }
    console.error('[REGISTER]', err)
    return NextResponse.json(
      { error: 'Registration failed. Please try again.' },
      { status: 500 }
    )
  }
}
