import SiteNav from '@/components/site/SiteNav'
import FullBleedSection from '@/components/site/FullBleedSection'
import ButtonLink from '@/components/site/ButtonLink'
import Ablauf from '@/components/site/Ablauf'
import Protokoll from '@/components/site/Protokoll'
import Pakete from '@/components/site/Pakete'
import Faq from '@/components/site/Faq'
import SiteFooter from '@/components/site/SiteFooter'

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <FullBleedSection
          image="hero-day"
          alt="Wärmepumpe vor einem modernen Einfamilienhaus am Vormittag"
          tone="day"
          priority
          titleAs="h1"
          title="Wärmepumpen-Wartung"
          subline="Ab 249 € im Jahr · Termin in 1 bis 10 Tagen · Alle Marken"
        >
          <ButtonLink href="#pakete">Mitglied werden</ButtonLink>
          <ButtonLink href="#ablauf" variant="photo">
            So läuft&apos;s
          </ButtonLink>
        </FullBleedSection>

        <FullBleedSection
          id="notdienst"
          image="night-service"
          alt="Wärmepumpe im Schnee vor einem beleuchteten Haus bei Nacht"
          tone="night"
          title="Auch nachts erreichbar"
          subline="24/7 Notfall-Hotline im Premium-Paket · Vor Ort in 1 bis 2 Tagen"
        >
          <ButtonLink href="/?paket=premium#pakete" variant="photo">
            Premium ansehen
          </ButtonLink>
        </FullBleedSection>

        <Ablauf />
        <Protokoll />
        <Pakete />

        {/* „Wer zu Ihnen kommt“ fehlt bewusst: erst mit echten Teamfotos (SHOW_TEAM_SECTION) */}

        <section className="px-6 pb-8 md:px-8">
          <p className="mx-auto max-w-content text-center text-body text-pewter">
            Wir warten alle gängigen Marken: Viessmann · Bosch · Vaillant · Daikin · Mitsubishi Electric · Panasonic ·
            Stiebel Eltron · Buderus
          </p>
        </section>

        <Faq />

        <section className="flex flex-col items-center bg-ash px-6 py-24 text-center md:py-32">
          <h2 className="text-section-title text-ink">Vor dem Winter warten lassen.</h2>
          <ButtonLink href="#pakete" className="mt-8 w-full md:w-auto md:min-w-60">
            Mitglied werden
          </ButtonLink>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
