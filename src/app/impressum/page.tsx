import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { COMPANY, COMPANY_CITY, COMPANY_STREET } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Impressum | Warmano',
  description: `Impressum – Warmano ist eine Marke der ${COMPANY}.`,
}

// Aufbau wie das Impressum von pista-shk.de (gleiche Gesellschaft)
export default function ImpressumPage() {
  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-140 text-body-lg text-graphite">
          <h1 className="text-section-title text-ink">Impressum</h1>

          <Block title="Anbieter">
            <p>{COMPANY}</p>
            <p>{COMPANY_STREET}</p>
            <p>{COMPANY_CITY}</p>
          </Block>

          <Block title="Vertreten durch">
            <p>Geschäftsführer: Fabian Leibinger</p>
          </Block>

          <Block title="Kontakt">
            <p>
              Telefon:{' '}
              <a href="tel:+498999951433" className="text-ink underline-offset-4 hover:underline">
                +49 89 99 95 14-133
              </a>
            </p>
            <p>
              E-Mail:{' '}
              <a href="mailto:info@warmano.de" className="text-ink underline-offset-4 hover:underline">
                info@warmano.de
              </a>
            </p>
          </Block>

          <Block title="Registereintrag">
            <p>Amtsgericht München, HRB 289101</p>
          </Block>

          <Block title="Umsatzsteuer-ID">
            <p>DE367614650</p>
          </Block>

          <Block title="Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV">
            <p>Fabian Leibinger</p>
            <p>{COMPANY_STREET}</p>
            <p>{COMPANY_CITY}</p>
          </Block>

          <Block title="Marke">
            <p>Warmano ist eine Marke der {COMPANY}.</p>
          </Block>

          <Block title="Verbraucherstreitbeilegung">
            <p>
              Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer
              Verbraucherschlichtungsstelle teilzunehmen.
            </p>
          </Block>

          <Block title="Links auf andere Websites">
            <p>
              Für Inhalte fremder Websites, auf die wir verlinken, sind deren Betreiber verantwortlich. Erfahren wir von
              rechtswidrigen Inhalten, entfernen wir den Link.
            </p>
          </Block>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-10">
      <h2 className="text-card-title text-ink">{title}</h2>
      <div className="mt-2">{children}</div>
    </section>
  )
}
