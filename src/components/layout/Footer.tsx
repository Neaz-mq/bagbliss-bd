'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ShoppingBag,
  Phone,
  Mail,
  Truck,
  ArrowUp,
  ChevronDown,
} from 'lucide-react'
import { ROUTES } from '@/constants'
import type { StoreContact } from '@/components/layout/ClientLayout'

const ACCOUNT_LINKS = [
  { label: 'My Cart', href: ROUTES.cart },
  { label: 'My Account', href: ROUTES.account },
  { label: 'Wishlist', href: ROUTES.wishlist },
  { label: 'My Orders', href: ROUTES.orders },
]

const PRODUCT_LINKS = [
  { label: 'All Bags', href: ROUTES.shop },
  { label: 'Mini Crossbody', href: '/shop?category=mini-crossbody' },
  { label: 'Chain Strap', href: '/shop?category=chain-strap' },
  { label: 'Leather Bags', href: '/shop?category=leather' },
  { label: 'New Arrivals', href: ROUTES.newArrivals },
]

// Help & policy pages: app/(shop)/contact, returns, terms, privacy
const QUICK_LINKS = [
  { label: 'Contact Us', href: '/contact' },
  { label: 'Returns & Refunds', href: '/returns' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Flash Sale', href: ROUTES.flashSale },
]

/**
 * Desktop: static column, always expanded, header not clickable.
 * Mobile (<=1024px): tap-to-expand accordion.
 *
 * The collapsible area is a single grid child (.footer-links-wrap >
 * .footer-links-inner) so the 0fr -> 1fr transition animates cleanly
 * with no leftover "auto" rows overlapping other items.
 */
function FooterColumn({
  title,
  links,
}: {
  title: string
  links: { label: string; href: string }[]
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="footer-column">
      <button
        type="button"
        className="footer-column-title"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
      >
        {title}
        <ChevronDown
          size={16}
          className={`footer-column-chevron ${open ? 'is-open' : ''}`}
        />
      </button>

      <div className={`footer-links-wrap ${open ? 'is-open' : ''}`}>
        <div className="footer-links-inner">
          <ul className="footer-links-list">
            {links.map((link, index) => (
              <li key={`${link.href}-${index}`}>
                <Link href={link.href} className="footer-link">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}

export default function Footer({ contact }: { contact: StoreContact }) {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <style jsx global>{`
        /*
          --mobile-nav-h is set dynamically at runtime by the BottomNav
          component (see separate snippet) via a ResizeObserver, so it
          always matches the nav's real rendered height on that device.
          The 84px here is only a fallback for the brief moment before
          that JS runs (first paint / hydration).

          --floating-widget-w is a safe-zone reserved for fixed-position
          floating UI (chat bubble bottom-right, notification/support
          icon bottom-left) that sits ON TOP of the page and is NOT part
          of this component. It exists at every viewport width, so the
          bottom bar must reserve space for it everywhere, not only
          inside the mobile media query.
        */
        :root {
          --mobile-nav-h: 84px;
          --floating-widget-w: 64px;
        }

        .footer {
          background: #fafaf8;
          font-family: 'Poppins', sans-serif;
          width: 100%;
          overflow-x: hidden;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .footer-main {
          background: #fafaf8;
          width: 100%;
          padding: 56px 0 32px;
          display: flex;
          justify-content: center;
        }

        .container-bagbliss {
          width: 100%;
          max-width: 1600px;
          margin: 0 auto;
          padding: 0 clamp(1.5rem, 4vw, 4rem);
          box-sizing: border-box;
        }

        .footer-grid-wrap {
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
          gap: 24px;
        }

        .footer-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1fr;
          gap: 32px;
          flex: 1;
          min-width: 0;
        }

        .footer-brand-column {
          text-align: left;
        }

        .footer-logo {
          display: inline-flex;
          align-items: center;
          justify-content: flex-start;
          gap: 12px;
          font-size: 1.6rem;
          font-weight: 700;
          color: #17172f;
          text-decoration: none;
          letter-spacing: -0.02em;
          margin-bottom: 18px;
          line-height: 1;
        }

        .footer-logo svg {
          color: #d08a60;
          display: block;
          flex-shrink: 0;
        }
        .footer-logo span {
          display: flex;
          align-items: center;
          line-height: 1;
        }

        .footer-grid-wrap {
          border-bottom: none !important;
          box-shadow: none !important;
        }

        .footer-brand-desc {
          font-size: 0.88rem;
          color: #8a8a8a;
          line-height: 1.7;
          margin: 0 0 22px;
          max-width: 320px;
          text-align: left;
        }

        .footer-info {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
          gap: 10px;
        }

        .footer-info-item {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          font-size: 0.86rem;
          line-height: 1.4;
          color: #6b6b6b;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-info-icon {
          width: 32px;
          height: 32px;
          border-radius: 999px;
          border: 1px solid #e3ddd5;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #d08a60;
          flex-shrink: 0;
          transition: all 0.25s ease;
        }

        a.footer-info-item:hover {
          color: #d08a60;
        }

        a.footer-info-item:hover .footer-info-icon {
          background: #d08a60;
          color: #ffffff;
          border-color: #d08a60;
        }

        .footer-column-title {
          all: unset;
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
          margin: 0 0 18px;
          font-size: 1rem;
          font-weight: 600;
          color: #17172f;
          text-align: left;
          font-family: inherit;
          cursor: default;
          box-sizing: border-box;
        }

        .footer-column-chevron {
          display: none;
        }

        /* Desktop: always fully visible, no clipping/animation */
        .footer-links-wrap {
          display: block;
        }

        .footer-links-inner {
          overflow: visible;
        }

        .footer-links-list {
          list-style: none;
          margin: 0;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 12px;
          text-align: left;
        }

        .footer-link {
          font-size: 0.88rem;
          color: #8a8a8a;
          text-decoration: none;
          transition: color 0.2s ease;
        }

        .footer-link:hover {
          color: #d08a60;
        }

        .footer-back-to-top {
          width: 44px;
          height: 44px;
          border-radius: 8px;
          background: #d08a60;
          border: none;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: background 0.2s ease;
          flex-shrink: 0;
        }

        .footer-back-to-top:hover {
          background: #b9744c;
        }

        .footer-bottom {
          background: #fafaf8;
          width: 100%;
          display: flex;
          justify-content: center;
          border-top: 1px solid #e6e2db;
        }

        /*
          FIX: padding-left added here (was previously only present on
          the right, and only inside the mobile media query). Floating
          widgets sit at fixed positions on BOTH sides of the viewport
          at EVERY width, so both sides need a permanent safe zone —
          not just below 1024px. This is what was overlapping the
          copyright text and the "Terms & condition" link on tablet /
          in-between widths before the mobile breakpoint below covered
          this range.
        */
        .footer-bottom-inner {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 12px;
          padding-top: 20px;
          padding-bottom: 20px;
          /* Equal safe zone on both sides so the copyright sits in the
             true centre of the page while still clearing the floating
             chat button. */
          padding-left: 90px;
          padding-right: 90px;
          box-sizing: border-box;
          width: 100%;
        }

        .footer-copyright {
          margin: 0;
          font-size: 0.82rem;
          color: #17172f;
          text-align: center;
        }

        .footer-bottom-links {
          display: flex;
          align-items: center;
          gap: 10px;
          margin: 0;
          font-size: 0.82rem;
          color: #17172f;
        }

        .footer-bottom-links a {
          color: #17172f;
          text-decoration: none;
        }

        .footer-bottom-links a:hover {
          color: #d08a60;
        }

        .footer-bottom-sep {
          color: #c9c4bc;
        }

        /*
          ---------- MOBILE ----------
          FIX: breakpoint raised from 640px -> 768px -> 1024px. The
          centered brand block + single-column accordion layout below
          is what "looks right", but it previously only turned on
          below 640px, then below 768px. Widths up through 1024px
          (e.g. 1018px) were still falling through to the old
          3-column, left-aligned, non-accordion layout that used to
          live in a separate "@media (max-width: 1024px)" block.
          That block has been removed and folded into this one, so
          everything up to 1024px now gets the same centered/accordion
          treatment as narrow phones.
        */
        @media (max-width: 1024px) {
          .footer-main {
            padding: 40px 0 0;
          }
          .footer-column:last-child {
            border-bottom: none;
          }

          .container-bagbliss {
            padding: 0 1.5rem;
          }

          .footer-grid-wrap {
            flex-direction: column;
            align-items: stretch;
            gap: 0;
          }

          .footer-grid {
            grid-template-columns: 1fr;
            row-gap: 0;
            text-align: left;
          }

          /*
            Brand block (logo, description, socials) is centered on
            mobile instead of left-aligned.

            .footer-logo is inline-flex, so text-align:center on the
            parent centers the whole logo block horizontally, while
            justify-content:center keeps the icon + "BagBliss BD" text
            centered relative to each other inside that block. The
            explicit width:fit-content + margin:0 auto is a second,
            more robust way of centering the same inline-flex block —
            keeping both means the logo stays centered even if the
            parent's text-align is ever overridden elsewhere.
          */
          .footer-brand-column {
            text-align: center;
          }

          .footer-logo {
            justify-content: center;
            width: fit-content;
            margin-left: auto;
            margin-right: auto;
          }

          .footer-brand-desc {
            max-width: 100%;
            margin-left: auto;
            margin-right: auto;
            text-align: center;
          }

          .footer-info {
            align-items: center;
          }

          .footer-links-list {
            text-align: left;
            justify-content: flex-start;
            align-items: flex-start;
          }

          .footer-brand-column {
            padding-bottom: 28px;
            margin-bottom: 8px;
            border-bottom: 1px solid #e6e2db;
          }

          .footer-column {
            border-bottom: 1px solid #e6e2db;
          }

          /*
            The desktop rule above sets margin: 0 0 18px on
            .footer-column-title. That margin is reset to 0 here so
            only the padding below controls the title-to-first-link
            spacing on mobile (avoids ~36px of dead space).
          */
          .footer-column-title {
            margin: 0;
            cursor: pointer;
            padding: 18px 2px;
          }

          .footer-column-chevron {
            display: block;
            color: #d08a60;
            transition: transform 0.25s ease;
            flex-shrink: 0;
          }

          .footer-column-chevron.is-open {
            transform: rotate(180deg);
          }

          /* Single grid child animates cleanly — no overlap */
          .footer-links-wrap {
            display: grid;
            grid-template-rows: 0fr;
            transition: grid-template-rows 0.25s ease;
          }

          .footer-links-wrap.is-open {
            grid-template-rows: 1fr;
          }

          .footer-links-inner {
            overflow: hidden;
          }

          .footer-links-list {
            padding: 2px 2px 20px;
            gap: 14px;
          }

          .footer-back-to-top {
            align-self: flex-end;
            margin-top: 16px;
            margin-right: 72px;
            margin-bottom: 18px;
          }

          /* Border removed on mobile — avoids a double-line look right
             under the last accordion row's own divider */
          .footer-bottom {
            display: none;
          }

          .footer-bottom-inner {
            flex-direction: column;
            align-items: center;
            padding-top: 18px;
            padding-bottom: calc(
              var(--mobile-nav-h) + env(safe-area-inset-bottom, 0px) + 20px
            );
            padding-left: var(--floating-widget-w);
            padding-right: var(--floating-widget-w);
            text-align: center;
            gap: 10px;
          }

          .footer-copyright,
          .footer-bottom-links {
            text-align: center;
          }
        }

        @media (max-width: 420px) {
          .container-bagbliss {
            padding: 0 0.85rem;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-main">
          <div className="container-bagbliss">
            <div className="footer-grid-wrap">
              <div className="footer-grid">
                {/* Brand Column */}
                <div className="footer-brand-column">
                  <Link href="/" className="footer-logo">
                    <ShoppingBag size={26} strokeWidth={1.5} />
                    <span>BagBliss BD</span>
                  </Link>

                  <p className="footer-brand-desc">
                    Bangladesh&apos;s most trendy mini crossbody bag store.
                    Premium imported bags at prices you&apos;ll love.
                  </p>

                  <div className="footer-info">
                    <span className="footer-info-item">
                      <span className="footer-info-icon">
                        <Truck size={15} />
                      </span>
                      Cash on Delivery all over Bangladesh
                    </span>
                    {/* Vercel env থেকে — Contact পেজের সাথে সবসময় এক থাকবে */}
                    {contact.phone && (
                      <a
                        href={`tel:${contact.phone}`}
                        className="footer-info-item"
                      >
                        <span className="footer-info-icon">
                          <Phone size={15} />
                        </span>
                        {contact.phone}
                      </a>
                    )}
                    {contact.email && (
                      <a
                        href={`mailto:${contact.email}`}
                        className="footer-info-item"
                      >
                        <span className="footer-info-icon">
                          <Mail size={15} />
                        </span>
                        {contact.email}
                      </a>
                    )}
                  </div>
                </div>

                <FooterColumn title="My Account" links={ACCOUNT_LINKS} />
                <FooterColumn title="Product" links={PRODUCT_LINKS} />
                <FooterColumn title="Help" links={QUICK_LINKS} />
              </div>

              <button
                type="button"
                className="footer-back-to-top"
                onClick={scrollToTop}
                aria-label="Scroll to top"
              >
                <ArrowUp size={18} />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="container-bagbliss footer-bottom-inner">
            <p className="footer-copyright" suppressHydrationWarning>
              &copy; {currentYear} BagBliss BD. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </>
  )
}
