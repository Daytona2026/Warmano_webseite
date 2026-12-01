import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import ButtonLink from '@/components/site/ButtonLink'

export default function NotFound() {
  return (
    <>
      <SiteNav />
      <main className="flex min-h-[70svh] flex-col items-center justify-center px-6 pt-14 text-center">
        <h1 className="text-section-title text-ink">Seite nicht gefunden</h1>
        <p className="mt-3 max-w-[65ch] text-body-lg text-graphite">
          Die angeforderte Seite existiert nicht oder wurde verschoben.
        </p>
        <ButtonLink href="/" variant="secondary" className="mt-8 w-full md:w-auto md:min-w-60">
          Zur Startseite
        </ButtonLink>
      </main>
      <SiteFooter />
    </>
  )
}
