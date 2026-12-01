const QUESTIONS = [
  {
    question: 'Bleibt meine Herstellergarantie erhalten?',
    answer: 'Ja. Wir warten nach Herstellervorgabe und dokumentieren jeden Schritt im Protokoll.',
  },
  {
    question: 'Was passiert, wenn bei der Wartung ein Defekt auffällt?',
    answer:
      'Sie erhalten vorab einen Festpreis für die Reparatur. Je nach Paket ist Material bis 100 € oder 250 € bereits enthalten.',
  },
  {
    question: 'In welchem Gebiet sind Sie unterwegs?',
    answer: 'München und Umland: [Landkreise/PLZ-Bereiche].',
  },
  {
    question: 'Welche Wärmepumpen warten Sie?',
    answer: 'Luft-Wasser-Wärmepumpen aller gängigen Hersteller. [Sole/Wasser ergänzen, falls angeboten.]',
  },
  {
    question: 'Wie kann ich kündigen?',
    answer:
      'Jederzeit online über den Button „Vertrag kündigen“ im Footer oder im Kundenkonto. [Fristen gemäß finaler AGB.]',
  },
]

export default function Faq() {
  return (
    <section className="px-6 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-180">
        <h2 className="text-center text-section-title text-ink">Häufige Fragen</h2>
        <div className="mt-10 border-t border-line-soft md:mt-12">
          {QUESTIONS.map((item) => (
            <details key={item.question} className="group border-b border-line-soft">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 py-5 text-body-lg font-medium text-ink [&::-webkit-details-marker]:hidden">
                {item.question}
                {/* Plus/Minus als dünne Linien (1,5 px) */}
                <span className="relative size-4 shrink-0" aria-hidden>
                  <span className="absolute top-1/2 left-0 h-[1.5px] w-4 -translate-y-1/2 bg-ink" />
                  <span className="absolute top-0 left-1/2 h-4 w-[1.5px] -translate-x-1/2 bg-ink group-open:hidden" />
                </span>
              </summary>
              <p className="max-w-[65ch] pb-6 text-body-lg text-graphite">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
