import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { FREE_SHIPPING_THRESHOLD, RETURN_DAYS } from '@/constants'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for shopping at BagBliss BD.',
  alternates: { canonical: '/terms' },
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      intro="By using this website or placing an order with BagBliss BD, you agree to these terms. Please read them carefully."
    >
      <h2>Orders</h2>
      <ul>
        <li>
          An order is confirmed when you receive an order number on screen or by
          email.
        </li>
        <li>
          For cash on delivery orders we may call you to confirm before
          dispatch. If we cannot reach you, the order may be cancelled.
        </li>
        <li>
          We may cancel an order if an item is out of stock, the price was shown
          in error, or the order looks fraudulent. If you already paid, we
          refund you in full.
        </li>
      </ul>

      <h2>Prices and payment</h2>
      <ul>
        <li>
          All prices are in Bangladeshi Taka (BDT) and include applicable VAT.
        </li>
        <li>The final price, including delivery, is calculated at checkout.</li>
        <li>
          We accept cash on delivery, bKash, Nagad and cards. Online payments
          are processed securely by SSLCommerz; we never see or store your card
          number.
        </li>
      </ul>

      <h2>Delivery</h2>
      <ul>
        <li>
          Inside Dhaka: usually 1–2 days. Outside Dhaka: usually 2–4 days.
          Express delivery is faster where available.
        </li>
        <li>
          Delivery times are estimates and can be affected by weather, holidays
          or courier delays.
        </li>
        <li>
          Delivery is free on orders over ৳
          {FREE_SHIPPING_THRESHOLD.toLocaleString('en-US')}.
        </li>
      </ul>

      <h2>Returns</h2>
      <p>
        You can return items within {RETURN_DAYS} days of delivery. See our{' '}
        <Link href="/returns">Returns &amp; Refunds policy</Link> for details.
      </p>

      <h2>Product information</h2>
      <p>
        We try to show colours and sizes accurately, but screens differ and
        small variations from the photos are possible.
      </p>

      <h2>Your account</h2>
      <ul>
        <li>
          Keep your password private. You are responsible for activity on your
          account.
        </li>
        <li>We may suspend accounts that are used for fraud or abuse.</li>
      </ul>

      <h2>Liability</h2>
      <p>
        Our total liability for any order is limited to the amount you paid for
        that order. Nothing in these terms limits rights you have under the
        Consumer Rights Protection Act, 2009 or other Bangladeshi law.
      </p>

      <h2>Changes and governing law</h2>
      <p>
        We may update these terms from time to time; the version on this page
        applies to new orders. These terms are governed by the laws of
        Bangladesh. Questions? <Link href="/contact">Contact us</Link>.
      </p>
    </LegalPage>
  )
}
