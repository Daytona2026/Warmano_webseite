import Image from 'next/image'
import { hasImage } from '@/lib/images'

const STEPS = [
  { title: 'Paket wählen', text: 'Online in wenigen Minuten. Gerät angeben, Wunschzeitraum aussuchen.' },
  { title: 'Wartung vor Ort', text: 'Nach Herstellervorgabe, mit Messwerten und Fotos. Dauer rund zwei Stunden.' },
  { title: 'Wir melden uns wieder', text: 'Ein Jahr später automatisch. Sie müssen an nichts denken.' },
]

const DETAIL_IMAGE = 'detail-fins.jpg'

export default function Ablauf() {
  return (
    <section id="ablauf" className="scroll-mt-14 px-6 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-content">
        <h2 className="text-center text-section-title text-ink">Einmal buchen. Jedes Jahr versorgt.</h2>

        <ol className="mt-12 grid gap-10 md:mt-16 md:grid-cols-3 md:gap-8">
          {STEPS.map((step, index) => (
            <li key={step.title}>
              <span className="block text-section-title text-pewter" aria-hidden>
                {index + 1}
              </span>
              <h3 className="mt-3 text-card-title text-ink">{step.title}</h3>
              <p className="mt-2 max-w-[65ch] text-body-lg text-graphite">{step.text}</p>
            </li>
          ))}
        </ol>

        <div className="relative mt-12 aspect-21/9 overflow-hidden rounded-md bg-placeholder-detail md:mt-16">
          {hasImage(DETAIL_IMAGE) && (
            <Image
              src={`/images/${DETAIL_IMAGE}`}
              alt="Frisch gereinigte Lamellen und Ventilatorgitter einer Wärmepumpe"
              fill
              sizes="(min-width: 1164px) 1100px, calc(100vw - 48px)"
              className="object-cover"
            />
          )}
        </div>
      </div>
    </section>
  )
}
