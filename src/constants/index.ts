export const APP_NAME = 'BagBliss BD'
export const APP_URL = 'https://bagbliss.com.bd'
export const SITE_NAME = 'BagBliss BD'
export const SITE_URL = 'https://bagbliss.com.bd'
// এক জায়গায় ট্যাগলাইন — footer, login পেজ আর SEO সবাই এটাই দেখায়
export const APP_DESCRIPTION =
  'Trendy everyday bags, delivered across Bangladesh.'

// ── Currency ─────────────────────────────────
export const CURRENCY = 'BDT'
export const CURRENCY_SYMBOL = '৳'

// ── Pagination ───────────────────────────────
export const DEFAULT_PAGE_SIZE = 12
export const ADMIN_PAGE_SIZE = 20

// ── Shipping ─────────────────────────────────
// ── Delivery & returns: single source of truth ──
// সার্ভার (buildOrder.ts), কার্ট আর চেকআউট সবাই এখান থেকেই পড়ে,
// তাই দাম বা সময় এক জায়গায় বদলালেই সব জায়গায় বদলাবে।
export const SHIPPING_INSIDE_DHAKA = 60
export const SHIPPING_OUTSIDE_DHAKA = 120
export const EXPRESS_INSIDE_DHAKA = 120
export const EXPRESS_OUTSIDE_DHAKA = 180
export const FREE_SHIPPING_THRESHOLD = 1500
export const RETURN_DAYS = 7

export type DeliveryType = 'standard' | 'express'
export type DeliveryZone = 'inside' | 'outside'

export const DELIVERY_RATES: Record<
  DeliveryType,
  Record<DeliveryZone, number>
> = {
  standard: { inside: SHIPPING_INSIDE_DHAKA, outside: SHIPPING_OUTSIDE_DHAKA },
  express: { inside: EXPRESS_INSIDE_DHAKA, outside: EXPRESS_OUTSIDE_DHAKA },
}

export const DELIVERY_TIMES: Record<
  DeliveryType,
  Record<DeliveryZone, string>
> = {
  standard: { inside: '1–2 days', outside: '2–4 days' },
  express: { inside: 'Next day', outside: '1–2 days' },
}

/** District "Dhaka" হলে ঢাকার ভেতরে, বাকি সব ঢাকার বাইরে। */
export function getDeliveryZone(district?: string | null): DeliveryZone {
  return (district ?? '').trim().toLowerCase().startsWith('dhaka')
    ? 'inside'
    : 'outside'
}

/** যেমন "Standard Delivery — Inside Dhaka, 1–2 days" */
export function getDeliveryLabel(
  type: string,
  district?: string | null
): string {
  const t: DeliveryType = type === 'express' ? 'express' : 'standard'
  const zone = getDeliveryZone(district)
  const name = t === 'express' ? 'Express Delivery' : 'Standard Delivery'
  const where = zone === 'inside' ? 'Inside Dhaka' : 'Outside Dhaka'
  return `${name} — ${where}, ${DELIVERY_TIMES[t][zone]}`
}

export function getDeliveryFee(
  type: DeliveryType,
  zone: DeliveryZone,
  subtotal: number
): number {
  if (subtotal >= FREE_SHIPPING_THRESHOLD) return 0
  return DELIVERY_RATES[type][zone]
}

// ── Order Status Labels ──────────────────────
export const ORDER_STATUS_LABELS = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
  refunded: 'Refunded',
} as const

// ── Order Status Colors ──────────────────────
export const ORDER_STATUS_COLORS = {
  pending: '#f59e0b',
  confirmed: '#3b82f6',
  processing: '#8b5cf6',
  shipped: '#06b6d4',
  delivered: '#22c55e',
  cancelled: '#ef4444',
  refunded: '#6b7280',
} as const

// ── Categories ───────────────────────────────
export const BAG_CATEGORIES = [
  { label: 'All Bags', value: 'all', emoji: '👜' },
  { label: 'Mini Crossbody', value: 'mini-crossbody', emoji: '👛' },
  { label: 'Chain Strap', value: 'chain-strap', emoji: '✨' },
  { label: 'Leather', value: 'leather', emoji: '💼' },
  { label: 'Canvas', value: 'canvas', emoji: '🎒' },
  { label: 'Party & Evening', value: 'party', emoji: '💖' },
] as const

// ── Sort Options ─────────────────────────────
export const SORT_OPTIONS = [
  { label: 'Newest First', value: 'newest' },
  { label: 'Price: Low to High', value: 'price_asc' },
  { label: 'Price: High to Low', value: 'price_desc' },
  { label: 'Most Popular', value: 'popular' },
  { label: 'Top Rated', value: 'rating' },
] as const

// ── BD Cities / Divisions ────────────────────
export const BD_DIVISIONS = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Mymensingh',
  'Rangpur',
] as const

export const BD_CITIES = [
  'Dhaka',
  'Chittagong',
  'Sylhet',
  'Rajshahi',
  'Khulna',
  'Barishal',
  'Mymensingh',
  'Rangpur',
  'Comilla',
  'Narayanganj',
  'Gazipur',
] as const

// ── Routes ───────────────────────────────────
export const ROUTES = {
  home: '/',
  shop: '/shop',
  newArrivals: '/new-arrivals',
  flashSale: '/flash-sale',
  product: (slug: string) => `/product/${slug}`,
  cart: '/cart',
  checkout: '/checkout',
  orderSuccess: (id: string) => `/order-success/${id}`,
  trackOrder: '/track-order',
  wishlist: '/wishlist',
  login: '/login',
  register: '/register',
  account: '/account',
  orders: '/account/orders',
  profile: '/account/profile',
  addresses: '/account/addresses',
  settings: '/account/settings',
  admin: '/admin',
} as const

// ── Payment Methods ──────────────────────────
export const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', icon: '💵' },
  { id: 'bkash', label: 'bKash', icon: '📱' },
  { id: 'nagad', label: 'Nagad', icon: '📱' },
  { id: 'card', label: 'Card (VISA/MC)', icon: '💳' },
] as const

// ── Social Links ─────────────────────────────
export const SOCIAL_LINKS = {
  facebook: 'https://facebook.com/bagblissbd',
  instagram: 'https://instagram.com/bagblissbd',
  youtube: 'https://youtube.com/@bagblissbd',
} as const

// ── SEO Defaults ─────────────────────────────
export const SEO = {
  title: 'BagBliss BD — Trendy Bags in Bangladesh',
  description:
    'Mini crossbody, tote, leather and party bags at fair prices. Cash on delivery and fast delivery across all 64 districts.',
  keywords: [
    'mini crossbody bag bangladesh',
    'bags bd',
    'girls bag dhaka',
    'fashion bag bangladesh',
    'imported bags',
    'bagbliss',
    'ব্যাগ বাংলাদেশ',
  ],
} as const

// ── Ratings & sold counts ────────────────────
// রিভিউ সিস্টেম এখনো তৈরি হয়নি, তাই seed ডেটার রেটিং, রিভিউ সংখ্যা আর
// "sold" সংখ্যা সাইটে দেখানো বন্ধ। আসল রিভিউ সিস্টেম চালু হলে true করুন।
export const SHOW_RATINGS = false
