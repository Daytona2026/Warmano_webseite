import type { Metadata } from 'next'
import SiteNav from '@/components/site/SiteNav'
import SiteFooter from '@/components/site/SiteFooter'
import { buttonBase, buttonVariants } from '@/components/site/ButtonLink'
import { PACKAGE, REFERRAL_BONUS } from '@/lib/site'
import { cn } from '@/lib/utils'

export const metadata: Metadata = {
  title: 'Empfehlen | Warmano',
  description: `Empfehlen Sie Warmano weiter: ${REFERRAL_BONUS} Gutschrift für jedes neue Mitglied.`,
}

const SHARE_TEXT = `Ich lasse meine Wärmepumpe von Warmano warten: ${PACKAGE.price} € im Jahr, Termin in 3 bis 5 Tagen, alle Marken. Gib bei der Buchung meinen Namen als Empfehlung an: https://warmano.de`

const STEPS = [
  {
    title: 'Weitersagen',
    text: 'Schicken Sie Freunden oder Nachbarn den Link zu Warmano, zum Beispiel per WhatsApp oder E-Mail.',
  },
  {
    title: 'Namen angeben',
    text: 'Bei der Buchung trägt das neue Mitglied Ihren Namen oder Ihre E-Mail-Adresse als Empfehlung ein.',
  },
  {
    title: `${REFERRAL_BONUS} erhalten`,
    text: `Nach der ersten Wartung des neuen Mitglieds schreiben wir Ihnen ${REFERRAL_BONUS} gut.`,
  },
]

// Teilnahmebedingungen Empfehlungsprogramm (vom Anwalt prüfen lassen, siehe TODO.md)
const TERMS = [
  'Teilnehmen können Mitglieder mit laufendem Wartungsvertrag.',
  'Die Empfehlung zählt, wenn das neue Mitglied bei der Buchung Ihren Namen oder Ihre E-Mail-Adresse angibt.',
  `Die Gutschrift von ${REFERRAL_BONUS} entsteht, sobald beim neuen Mitglied die erste Wartung durchgeführt wurde. Sie wird mit Ihren nächsten Beiträgen verrechnet und nicht bar ausgezahlt.`,
  'Das neue Mitglied darf nicht schon vorher Mitglied gewesen sein. Eine Empfehlung für den eigenen Haushalt zählt nicht.',
  'Wir können das Programm für die Zukunft ändern oder beenden. Bereits entstandene Gutschriften bleiben erhalten.',
]

export default function EmpfehlenPage() {
  return (
    <>
      <SiteNav />
      <main className="px-6 pt-32 pb-16 md:px-8 md:pb-28">
        <div className="mx-auto max-w-160">
          <h1 className="text-section-title text-ink">Empfehlen und {REFERRAL_BONUS} erhalten.</h1>
          <p className="mt-4 text-body-lg text-graphite">
            Für jedes neue Mitglied, das Sie zu Warmano bringen, schreiben wir Ihnen {REFERRAL_BONUS} gut.
          </p>

          <ol className="mt-12 grid gap-8 md:grid-cols-3">
            {STEPS.map((step, index) => (
              <li key={step.title}>
                <span className="block text-section-title text-pewter" aria-hidden>
                  {index + 1}
                </span>
                <h2 className="mt-3 text-card-title text-ink">{step.title}</h2>
                <p className="mt-2 text-body-lg text-graphite">{step.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-12 flex flex-col gap-3 md:flex-row">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT)}`}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonBase, buttonVariants.primary, 'md:min-w-60')}
            >
              Per WhatsApp teilen
            </a>
            <a
              href={`mailto:?subject=${encodeURIComponent('Wärmepumpen-Wartung von Warmano')}&body=${encodeURIComponent(SHARE_TEXT)}`}
              className={cn(buttonBase, buttonVariants.secondary, 'md:min-w-60')}
            >
              Per E-Mail teilen
            </a>
          </div>

          <h2 className="mt-16 text-card-title text-ink">Teilnahmebedingungen</h2>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-body text-graphite">
            {TERMS.map((term) => (
              <li key={term}>{term}</li>
            ))}
          </ul>
        </div>
      </main>
      <SiteFooter />
    </>
  )
}
