import Link from 'next/link'

// পলিসি পেজগুলোর (privacy, terms, returns, contact) জন্য একটাই সাদামাটা লেআউট।
// ⚠️ লেখাগুলো সাধারণ বাংলাদেশি ই-কমার্সের প্রচলিত নিয়ম ধরে লেখা, আইনি পরামর্শ নয়।
// আসল ব্যবসা চালু করার আগে একজন আইনজীবীকে দিয়ে দেখিয়ে নিন।

export const LEGAL_LAST_UPDATED = '15 December 2026'

export default function LegalPage({
  title,
  intro,
  children,
}: {
  title: string
  intro?: string
  children: React.ReactNode
}) {
  return (
    <main className="container-bagbliss legal-page">
      <style>{`
        .legal-page { max-width: 760px; padding-top: 2.5rem; padding-bottom: 4rem; color: #374151; line-height: 1.7; font-size: 0.95rem; }
        .legal-page h1 { font-size: 2rem; color: #1a1a2e; margin: 0 0 0.35rem; }
        .legal-page .legal-updated { color: #6b7280; font-size: 0.82rem; margin: 0 0 1.5rem; }
        .legal-page .legal-intro { font-size: 1rem; margin: 0 0 2rem; }
        .legal-page h2 { font-size: 1.15rem; color: #1a1a2e; margin: 2rem 0 0.5rem; }
        .legal-page ul { padding-left: 1.25rem; margin: 0.5rem 0; }
        .legal-page li { margin: 0.25rem 0; }
        .legal-page a { color: #E91E8C; text-decoration: underline; }
        .legal-page .legal-nav { display: flex; flex-wrap: wrap; gap: 1rem; margin-top: 3rem; padding-top: 1.25rem; border-top: 1px solid #e5e7eb; font-size: 0.85rem; }
      `}</style>
      <h1>{title}</h1>
      <p className="legal-updated">Last updated: {LEGAL_LAST_UPDATED}</p>
      {intro && <p className="legal-intro">{intro}</p>}
      {children}
      <nav className="legal-nav" aria-label="Store policies">
        <Link href="/returns">Returns &amp; Refunds</Link>
        <Link href="/terms">Terms &amp; Conditions</Link>
        <Link href="/privacy">Privacy Policy</Link>
        <Link href="/contact">Contact Us</Link>
      </nav>
    </main>
  )
}

/** Vercel env থেকে দোকানের যোগাযোগের তথ্য (কোডে সরাসরি লেখা হয় না) */
export function getStoreContact() {
  const email = process.env.STORE_EMAIL ?? ''
  const phone = process.env.STORE_PHONE ?? ''
  const digits = phone.replace(/\D/g, '')
  const whatsapp = digits ? `https://wa.me/${digits}` : ''
  return { email, phone, whatsapp }
}
