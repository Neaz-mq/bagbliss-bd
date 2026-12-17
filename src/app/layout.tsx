import type { Metadata } from 'next'
import { Suspense } from 'react'
import { Toaster } from 'react-hot-toast'
import { SessionProvider } from 'next-auth/react'
import ClientLayout from '@/components/layout/ClientLayout'
import { SITE_URL } from '@/lib/site'
import { APP_DESCRIPTION } from '@/constants'
import { getStoreContact } from '@/components/legal/LegalPage'
import './globals.css'

export const metadata: Metadata = {
  title: {
    default: 'BagBliss BD — Trendy Bags in Bangladesh',
    template: '%s | BagBliss BD',
  },
  description:
    'Shop mini crossbody, tote, leather and party bags with cash on delivery and fast delivery across Bangladesh.',
  keywords: [
    'mini crossbody bag bangladesh',
    'tote bag bangladesh',
    'bags bd',
    'girls bag dhaka',
    'fashion bag bangladesh',
    'imported bags dhaka',
  ],
  authors: [{ name: 'BagBliss BD' }],
  creator: 'BagBliss BD',
  metadataBase: new URL(SITE_URL),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: SITE_URL,
    siteName: 'BagBliss BD',
    title: 'BagBliss BD — Trendy Bags in Bangladesh',
    description: APP_DESCRIPTION,
  },
  icons: {
    icon: '/favicon.svg',
    shortcut: '/favicon.svg',
    apple: '/favicon.svg',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* ⚡ ফন্ট ও ছবির সার্ভারে আগেই সংযোগ — CSS @import চেইনের বদলে সরাসরি লোড */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Poppins:wght@300;400;500;600;700;800&display=swap"
        />
      </head>
      <body suppressHydrationWarning>
        <SessionProvider>
          <Suspense fallback={null}>
            {/*
              ClientLayout checks the pathname:
              - /admin/* → renders children only (no Navbar/Footer/CartDrawer)
              - everything else → wraps with Navbar + CartDrawer + navbar-spacer + Footer
            */}
            <ClientLayout contact={getStoreContact()}>{children}</ClientLayout>
          </Suspense>
        </SessionProvider>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3000,
            style: {
              background: '#1A1A2E',
              color: '#FDFAF7',
              fontFamily: 'Nunito, sans-serif',
              borderRadius: '999px',
              padding: '12px 24px',
            },
            success: {
              iconTheme: {
                primary: '#CA865D',
                secondary: '#FDFAF7',
              },
            },
          }}
        />
      </body>
    </html>
  )
}
