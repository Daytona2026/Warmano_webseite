import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import ButtonLink from '@/components/site/ButtonLink'

export const metadata: Metadata = {
  title: 'Kündigung eingegangen | Warmano',
  robots: { index: false },
}

export default async function BestaetigungPage({
  searchParams,
}: {
  searchParams: Promise<{ nr?: string; eingang?: string; zeitpunkt?: string }>
}) {
  const { nr, eingang, zeitpunkt } = await searchParams

  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-140">
          <h1 className="text-section-title text-ink">Kündigung eingegangen</h1>
          <p className="mt-4 text-body-lg text-graphite">
            Wir haben Ihre Kündigung erhalten und bestätigen sie zusätzlich per E-Mail. Bitte speichern oder drucken Sie
            diese Seite.
          </p>
          <dl className="mt-8 divide-y divide-line-soft border-y border-line-soft text-body">
            {nr && <Row label="Vorgangsnummer" value={nr} />}
            {eingang && <Row label="Eingang" value={eingang} />}
            {zeitpunkt && <Row label="Kündigung" value={zeitpunkt} />}
          </dl>
          <ButtonLink href="/" variant="secondary" className="mt-8 w-full md:w-auto md:min-w-60">
            Zur Startseite
          </ButtonLink>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 py-3">
      <dt className="text-pewter">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  )
}
