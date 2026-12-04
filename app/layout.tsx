import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Inter } from 'next/font/google'
import { SmartsuppChat } from '@/components/site/smartsupp-chat'
import { SITE_ORIGIN } from '@/lib/site-config'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' })

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: 'Trust Wallet Support | Help Center',
  description:
    'Get instant answers to your questions or connect with our expert Trust Wallet support team.',
  generator: 'v0.app',
  robots: { index: false, follow: false },
  icons: {
    icon: 'https://trustwallet.com/favicon.ico',
  },
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  colorScheme: 'light',
  themeColor: '#0500FF',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={`${inter.variable} light scroll-smooth bg-background`}>
      <body className="font-sans antialiased">
        {children}
        <SmartsuppChat />
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
