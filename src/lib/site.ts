// সাইটের আসল ঠিকানা এক জায়গায়। নিজের ডোমেইন কিনলে শুধু Vercel-এ
// NEXT_PUBLIC_APP_URL বদলালেই metadata, sitemap আর robots সব ঠিক হয়ে যাবে।
export const SITE_URL = (
  process.env.NEXT_PUBLIC_APP_URL ?? 'https://bagbliss-bd.vercel.app'
).replace(/\/$/, '')
