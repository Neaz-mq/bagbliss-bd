import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import connectDB from '@/lib/mongodb'
import { expireStaleOnlineOrders } from '@/lib/paymentFlow'

export const dynamic = 'force-dynamic'

// কাস্টমার পেমেন্ট পেজ ছেড়ে চলে গেলে অর্ডার unpaid থেকে যায় আর স্টক আটকে থাকে।
// মূল কাজ expireStaleOnlineOrders()-এ; নতুন অর্ডারের সময়ও সেটা ডাকা হয়।
// Vercel Cron নিজে `Authorization: Bearer $CRON_SECRET` পাঠায়।
export async function GET(req: NextRequest) {
  const secret = process.env.CRON_SECRET
  if (!secret || req.headers.get('authorization') !== `Bearer ${secret}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  await connectDB()
  const result = await expireStaleOnlineOrders(200)
  return NextResponse.json(result)
}
