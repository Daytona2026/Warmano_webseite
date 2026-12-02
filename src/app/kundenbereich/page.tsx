import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import ButtonLink from '@/components/site/ButtonLink'
import { ACCOUNT_URL } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Kundenkonto | Warmano',
  description: 'Verträge, Rechnungen, Termine und Support-Anfragen im Warmano-Kundenportal.',
}

// Kundendaten nur über das Odoo-Portal mit Login. Die frühere Abfrage per E-Mail-Adresse
// (ohne Anmeldung) ist entfallen, weil sie fremde Rechnungen und Tickets offenlegte.
export default function KundenbereichPage() {
  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-140">
          <h1 className="text-section-title text-ink">Kundenkonto</h1>
          <p className="mt-4 text-body-lg text-graphite">
            Im Kundenportal finden Sie Ihre Verträge und Rechnungen, buchen Ihren Wartungstermin und stellen
            Support-Anfragen. Die Zugangsdaten erhalten Sie nach der Buchung per E-Mail.
          </p>
          <ButtonLink href={ACCOUNT_URL} className="mt-8 w-full md:w-auto md:min-w-60">
            Zum Kundenportal
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
