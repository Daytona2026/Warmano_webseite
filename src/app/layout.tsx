import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import StructuredData from '@/components/StructuredData'
import CookieBanner from '@/components/CookieBanner'
import OdooLiveChat from '@/components/OdooLiveChat'
import { hasImage } from '@/lib/images'
import { COMPANY } from '@/lib/site'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-manrope',
})

const TITLE = 'Wärmepumpen-Wartung in München | Warmano'
const DESCRIPTION =
  'Wartungs-Abo für Ihre Wärmepumpe in München und Umland. Ab 249 € im Jahr, Termin in 1 bis 10 Tagen, alle Marken. Mit Protokoll als Nachweis für die Herstellergarantie.'
// og-image.jpg erst einbinden, wenn die Datei existiert (docs/IMAGES.md)
const OG_IMAGES = hasImage('og-image.jpg')
  ? [{ url: '/images/og-image.jpg', width: 1200, height: 630, alt: 'Warmano Wärmepumpen-Wartung' }]
  : undefined

export const metadata: Metadata = {
  metadataBase: new URL('https://warmano.de'),
  title: TITLE,
  description: DESCRIPTION,
  authors: [{ name: COMPANY }],
  publisher: COMPANY,
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://warmano.de',
    siteName: 'Warmano',
    title: TITLE,
    description: DESCRIPTION,
    images: OG_IMAGES,
  },
  twitter: {
    card: OG_IMAGES ? 'summary_large_image' : 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  themeColor: '#FFFFFF',
  width: 'device-width',
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="de" className={manrope.variable}>
      <head>
        {/* Preconnect for third-party domains to reduce latency */}
        <link rel="preconnect" href="https://warmano.odoo.com" />
        <link rel="dns-prefetch" href="https://warmano.odoo.com" />
        <StructuredData />
      </head>
      <body>
        {children}
        <CookieBanner />
        <OdooLiveChat />
      </body>
    </html>
  )
}
