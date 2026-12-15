import type { Metadata } from 'next'
import Link from 'next/link'
import LegalPage from '@/components/legal/LegalPage'
import { RETURN_DAYS } from '@/constants'

export const metadata: Metadata = {
  title: 'Returns & Refunds',
  description: `BagBliss BD return and refund policy: ${RETURN_DAYS}-day easy returns across Bangladesh.`,
  alternates: { canonical: '/returns' },
}

export default function ReturnsPage() {
  return (
    <LegalPage
      title="Returns & Refunds"
      intro={`We want you to love your bag. If something is not right, you can return it within ${RETURN_DAYS} days of delivery.`}
    >
      <h2>Who can return</h2>
      <ul>
        <li>
          Request a return within {RETURN_DAYS} days of receiving your order.
        </li>
        <li>
          The bag must be unused, with all tags attached and in its original
          packaging.
        </li>
        <li>
          Items marked &quot;final sale&quot; on the product page cannot be
          returned unless they arrive damaged or wrong.
        </li>
      </ul>

      <h2>Damaged, defective or wrong item</h2>
      <ul>
        <li>
          Please check your parcel in front of the delivery rider if you can.
        </li>
        <li>
          Tell us within 48 hours of delivery and send clear photos (an unboxing
          video helps a lot).
        </li>
        <li>
          We will arrange a free pickup and send a replacement, or give a full
          refund including the delivery charge.
        </li>
      </ul>

      <h2>Change of mind</h2>
      <ul>
        <li>
          You can return an unused item for a refund or exchange it for another
          bag.
        </li>
        <li>
          The return delivery cost is paid by the customer, and the original
          delivery charge is not refunded.
        </li>
      </ul>

      <h2>How to start a return</h2>
      <ul>
        <li>
          Contact us with your order number from the{' '}
          <Link href="/contact">Contact page</Link>.
        </li>
        <li>We confirm the return and share the pickup or drop-off details.</li>
        <li>Once the bag reaches us, we inspect it within 2 business days.</li>
      </ul>

      <h2>Refunds</h2>
      <ul>
        <li>
          Approved refunds are sent within 3–5 business days after inspection.
        </li>
        <li>
          Card and online payments are refunded to the original payment method.
          Your bank may take a few extra days to show it.
        </li>
        <li>
          Cash on delivery orders are refunded by bKash or Nagad to a number you
          give us.
        </li>
      </ul>

      <h2>Cancelling an order</h2>
      <p>
        You can cancel free of charge before the order is handed to the courier.
        After dispatch, the order follows this return policy.
      </p>
    </LegalPage>
  )
}
