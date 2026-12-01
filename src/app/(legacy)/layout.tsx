import { Inter } from 'next/font/google'

// Seiten im alten Look, bis sie auf DESIGN.md umgestellt sind (siehe legacy.css)
const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export default function LegacyLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <div className={`legacy ${inter.variable}`}>{children}</div>
}
