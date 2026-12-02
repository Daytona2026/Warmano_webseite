import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'

// Rahmen für Rechtstexte (Datenschutz, AGB): Inhalt ohne Klassen, Gestaltung über .prose-warmano
export default function LegalPage({
  title,
  updated,
  children,
}: {
  title: string
  updated: string
  children: React.ReactNode
}) {
  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-180">
          <h1 className="text-section-title text-ink">{title}</h1>
          <div className="prose-warmano mt-4">{children}</div>
          <p className="mt-12 border-t border-line-soft pt-6 text-fine-print text-pewter">Stand: {updated}</p>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
