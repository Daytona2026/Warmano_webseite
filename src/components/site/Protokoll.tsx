import Link from 'next/link'
import { SAMPLE_PROTOCOL_PDF_URL } from '@/lib/site'

const ROWS = [
  { label: 'Kältekreis', value: 'Dicht' },
  { label: 'Verdampfer', value: 'Gereinigt' },
  { label: 'Kondensatablauf', value: 'Frei' },
  { label: 'Vorlauftemperatur', value: '35 °C' },
  { label: 'Fotos', value: '6' },
]

export default function Protokoll() {
  return (
    <section className="px-6 py-16 md:px-8 md:py-28">
      <div className="mx-auto grid max-w-content items-center gap-12 md:grid-cols-2 md:gap-16">
        <div>
          <h2 className="text-section-title text-ink">Ihr Nachweis für die Garantie.</h2>
          <p className="mt-4 max-w-[65ch] text-body-lg text-graphite">
            Nach jeder Wartung erhalten Sie am selben Tag ein Protokoll mit allen Messwerten und Fotos. Viele Hersteller
            verlangen diesen Nachweis, damit die Garantie erhalten bleibt.
          </p>
          {SAMPLE_PROTOCOL_PDF_URL && (
            <Link
              href={SAMPLE_PROTOCOL_PDF_URL}
              className="mt-6 inline-flex min-h-11 items-center text-body text-ink underline-offset-4 transition-colors hover:underline"
            >
              Beispielprotokoll als PDF
            </Link>
          )}
        </div>

        {/* Gebauter Protokoll-Screen im Handyrahmen (kein Bild), Beispieldaten */}
        <figure className="mx-auto w-full max-w-75 rounded-md border-8 border-graphite bg-carbon text-on-dark">
          <div className="rounded-sm bg-carbon px-5 pt-6 pb-8">
            <p className="text-fine-print text-on-dark-muted">Beispiel</p>
            <p className="mt-4 text-fine-print text-on-dark-muted">14. Oktober 2026</p>
            <p className="mt-1 text-card-title">Wartung abgeschlossen</p>
            <dl className="mt-6 divide-y divide-white/10 border-y border-white/10">
              {ROWS.map((row) => (
                <div key={row.label} className="flex justify-between gap-4 py-3 text-body">
                  <dt className="text-on-dark-muted">{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-fine-print text-on-dark-muted">Techniker: M. Beispiel</p>
          </div>
          <figcaption className="sr-only">Beispiel eines Wartungsprotokolls</figcaption>
        </figure>
      </div>
    </section>
  )
}
