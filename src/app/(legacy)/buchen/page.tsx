import { Metadata } from 'next'
import Header from '@/components/sections/Header'
import Footer from '@/components/sections/Footer'
import BookingWidget from '@/components/sections/BookingWidget'
import { DEFAULT_PACKAGE, isPackageId } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Wartung buchen | WARMANO',
  description: 'Wartungs-Abo für Ihre Wärmepumpe online buchen.',
}

// Bestehende Buchungsstrecke, unverändert übernommen; ?paket= wählt das Paket vor
export default async function BuchenPage({ searchParams }: { searchParams: Promise<{ paket?: string }> }) {
  const { paket } = await searchParams

  return (
    <>
      <Header />
      <main className="pt-20">
        <BookingWidget initialPackage={isPackageId(paket) ? paket : DEFAULT_PACKAGE} />
      </main>
      <Footer />
    </>
  )
}
