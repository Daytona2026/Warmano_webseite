import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import BookingFlow from '@/components/site/BookingFlow'
import { DEFAULT_PACKAGE, isPackageId } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Wartung buchen | Warmano',
  description: 'Wartungs-Abo für Ihre Wärmepumpe online buchen.',
}

// ?paket= wählt das Paket vor (Formular auf der Startseite)
export default async function BuchenPage({ searchParams }: { searchParams: Promise<{ paket?: string }> }) {
  const { paket } = await searchParams

  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-160">
          <BookingFlow initialPackage={isPackageId(paket) ? paket : DEFAULT_PACKAGE} />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
