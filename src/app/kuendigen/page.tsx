import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import CancellationForm from './CancellationForm'

export const metadata: Metadata = {
  title: 'Vertrag kündigen | Warmano',
  description: 'Kündigen Sie Ihren Warmano-Wartungsvertrag online.',
}

// Kündigungsbutton nach § 312k BGB. Texte und Fristen vom Anwalt prüfen lassen (TODO.md).
export default function KuendigenPage() {
  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-140">
          <h1 className="text-section-title text-ink">Vertrag kündigen</h1>
          <p className="mt-4 text-body-lg text-graphite">
            Ihr Wartungsvertrag läuft 24 Monate und endet dann von selbst, wenn Sie ihn nicht aktiv verlängern. Hier
            können Sie ihn online kündigen, zum Beispiel aus wichtigem Grund. Sie erhalten danach eine Bestätigung.
          </p>
          <CancellationForm />
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
