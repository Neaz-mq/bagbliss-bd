import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How BagBliss BD collects, uses and protects your personal information.',
  alternates: { canonical: '/privacy' },
}

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro="This policy explains what information BagBliss BD collects when you use our website, why we collect it and how we keep it safe."
    >
      <h2>Information we collect</h2>
      <ul>
        <li>
          Account details: your name, email address and password (stored only as
          a secure hash).
        </li>
        <li>
          Order details: delivery name, phone number, address and the items you
          buy.
        </li>
        <li>
          If you sign in with Google or Facebook, we receive your name, email
          and profile picture from that service.
        </li>
        <li>
          Basic technical data such as your IP address, used to keep the site
          secure and prevent abuse.
        </li>
      </ul>

      <h2>Payment information</h2>
      <p>
        Online payments are handled by SSLCommerz. Your card, bKash or Nagad
        details go directly to them; we never see or store full card numbers.
      </p>

      <h2>How we use your information</h2>
      <ul>
        <li>To process, deliver and support your orders.</li>
        <li>
          To send order confirmations and account emails, such as password
          resets.
        </li>
        <li>To protect the site against fraud and misuse.</li>
        <li>We do not sell your personal information.</li>
      </ul>

      <h2>Who we share it with</h2>
      <p>Only with the services we need to run the store:</p>
      <ul>
        <li>
          Courier partners, to deliver your order (name, phone and address).
        </li>
        <li>SSLCommerz, to process online payments.</li>
        <li>
          Our hosting, database, image and email providers, which store or send
          data on our behalf.
        </li>
        <li>Authorities, if the law requires it.</li>
      </ul>

      <h2>Cookies and local storage</h2>
      <p>
        We use essential cookies to keep you signed in, and your browser&apos;s
        storage to remember your cart and wishlist. We do not use advertising
        cookies.
      </p>

      <h2>How long we keep data</h2>
      <p>
        We keep order records for as long as needed for accounting and legal
        reasons. You can ask us to delete your account at any time.
      </p>

      <h2>Your choices</h2>
      <ul>
        <li>You can view and update your details from your account page.</li>
        <li>
          To get a copy of your data or delete your account,{' '}
          <Link href="/contact">contact us</Link>.
        </li>
      </ul>

      <h2>Security</h2>
      <p>
        We use HTTPS, hashed passwords and limited access to customer data. No
        system is perfectly secure, so please use a strong password that you do
        not use elsewhere.
      </p>

      <h2>Changes</h2>
      <p>
        If we change this policy, we will update the date at the top of this
        page.
      </p>
    </LegalPage>
  )
}
