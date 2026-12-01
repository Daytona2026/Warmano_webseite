import type { Metadata, Viewport } from 'next'
import { Manrope } from 'next/font/google'
import './globals.css'
import StructuredData from '@/components/StructuredData'
import CookieBanner from '@/components/CookieBanner'
import OdooLiveChat from '@/components/OdooLiveChat'

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  display: 'swap',
  variable: '--font-manrope',
})

export const metadata: Metadata = {
  metadataBase: new URL('https://warmano.de'),
  title: 'WARMANO | Professionelle Wärmepumpen-Wartung & Service',
  description: 'Ihr Partner für Wärmepumpen-Wartung in München. Transparente Festpreise, digitales Scheckheft, schnelle Termine. Ab 249€/Jahr als Subscription.',
  keywords: ['Wärmepumpe', 'Wartung', 'Service', 'München', 'Bayern', 'Heizung', 'Subscription', 'Festpreis'],
  authors: [{ name: 'Leibinger Asset Management GmbH' }],
  creator: 'WARMANO',
  publisher: 'Leibinger Asset Management GmbH',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'de_DE',
    url: 'https://warmano.de',
    siteName: 'WARMANO',
    title: 'WARMANO | Professionelle Wärmepumpen-Wartung & Service',
    description: 'Ihr Partner für Wärmepumpen-Wartung in München. Transparente Festpreise, digitales Scheckheft, schnelle Termine.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'WARMANO - Wärmepumpen-Wartung & Service',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WARMANO | Professionelle Wärmepumpen-Wartung & Service',
    description: 'Ihr Partner für Wärmepumpen-Wartung in München. Transparente Festpreise, digitales Scheckheft, schnelle Termine.',
    images: ['/og-image.jpg'],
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
