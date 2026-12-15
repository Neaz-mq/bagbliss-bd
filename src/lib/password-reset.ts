import crypto from 'crypto'

// পাসওয়ার্ড রিসেট টোকেন — ইন্ডাস্ট্রি স্ট্যান্ডার্ড নিয়মে:
// • ইমেইলে যায় র‍্যান্ডম টোকেন, ডাটাবেসে থাকে শুধু তার sha256 হ্যাশ
//   (DB ফাঁস হলেও কেউ লিংক বানাতে পারবে না)
// • ৩০ মিনিট মেয়াদ, একবার ব্যবহারের পর মুছে যায়

export const RESET_TOKEN_TTL_MINUTES = 30

export function createResetToken() {
  const token = crypto.randomBytes(32).toString('hex')
  return {
    token,
    hash: hashResetToken(token),
    expires: new Date(Date.now() + RESET_TOKEN_TTL_MINUTES * 60 * 1000),
  }
}

export function hashResetToken(token: string): string {
  return crypto.createHash('sha256').update(token).digest('hex')
}

/** দুটো হ্যাশ সময়-নিরপেক্ষভাবে মেলায় (timing attack ঠেকাতে) */
export function safeEqualHex(a: string, b: string): boolean {
  const ab = Buffer.from(a, 'hex')
  const bb = Buffer.from(b, 'hex')
  return ab.length === bb.length && crypto.timingSafeEqual(ab, bb)
}
