import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage, { getStoreContact } from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Get in touch with BagBliss BD about orders, delivery or returns.',
  alternates: { canonical: '/contact' },
}

export default function ContactPage() {
  // ফোন আর ইমেইল আসে Vercel env (STORE_PHONE, STORE_EMAIL) থেকে
  const { email, phone, whatsapp } = getStoreContact()

  return (
    <LegalPage
      title="Contact Us"
      intro="Questions about an order, delivery or a return? We are happy to help."
    >
      <h2>Reach us</h2>
      <ul>
        {phone && (
          <li>
            Phone: <a href={`tel:${phone}`}>{phone}</a>
          </li>
        )}
        {whatsapp && (
          <li>
            WhatsApp:{' '}
            <a href={whatsapp} target="_blank" rel="noopener noreferrer">
              Chat with us
            </a>
          </li>
        )}
        {email && (
          <li>
            Email: <a href={`mailto:${email}`}>{email}</a>
          </li>
        )}
        {!phone && !email && <li>Contact details will be added here soon.</li>}
      </ul>

      <h2>Hours</h2>
      <p>
        Saturday to Thursday, 10:00 am to 8:00 pm (Bangladesh time). We reply to
        messages within one business day.
      </p>

      <h2>Help with an order</h2>
      <ul>
        <li>Please include your order number so we can help faster.</li>
        <li>
          Returns and refunds: see our{' '}
          <Link href="/returns">Returns &amp; Refunds policy</Link>.
        </li>
        <li>
          Your orders: <Link href="/account/orders">My Orders</Link> (sign in
          required).
        </li>
      </ul>
    </LegalPage>
  )
}
