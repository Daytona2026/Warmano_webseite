import { BOOKING_PATH, EMERGENCY_SERVICE, PACKAGE } from '@/lib/site'
import ButtonLink from '@/components/site/ButtonLink'

// Ein Produkt: Wartungs-Abo für 349 € im Jahr. Darunter der Notrufservice für Mitglieder.
export default function Preis() {
  return (
    <section id="preis" className="scroll-mt-14 px-6 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-140">
        <h2 className="text-center text-section-title text-ink">Ein Paket. Ein Preis.</h2>

        <div className="mt-10 rounded-sm border border-line p-6 md:mt-12 md:p-8">
          <p className="text-card-title text-ink">{PACKAGE.name}</p>
          <p className="mt-1 text-price text-ink">
            {PACKAGE.price} €<span className="text-body text-pewter"> / Jahr</span>
          </p>
          <ul className="mt-4 space-y-1 text-body-lg text-graphite">
            {PACKAGE.services.map((service) => (
              <li key={service}>{service}</li>
            ))}
          </ul>
        </div>

        {/* Mobil klebt der Button unten, solange der Abschnitt im Bild ist */}
        <div className="sticky bottom-0 -mx-6 mt-8 bg-canvas px-6 py-3 md:static md:mx-0 md:bg-transparent md:p-0 md:text-center">
          <ButtonLink href={BOOKING_PATH} className="w-full md:w-auto md:min-w-70">
            Weiter zur Buchung
          </ButtonLink>
        </div>

        <p className="mt-4 text-center text-fine-print text-pewter">
          Preise inkl. MwSt. Anfahrt und Protokoll immer inklusive. Laufzeit 24 Monate mit zwei Wartungen. Danach
          verlängern Sie mit einem Klick, sonst endet der Vertrag von selbst. Zahlung monatlich oder jährlich im Voraus.
        </p>

        <div id="notruf" className="mt-16 scroll-mt-20 border-t border-line-soft pt-12">
          <h3 className="text-card-title text-ink">Exklusiv für Mitglieder: Notrufservice</h3>
          <p className="mt-2 text-body-lg text-graphite">
            Nur Mitglieder erreichen uns rund um die Uhr. Die Notrufnummer finden Sie in Ihrem Kundenportal. Ein Einsatz
            wird nach Aufwand berechnet.
          </p>
          <dl className="mt-6 divide-y divide-line-soft border-y border-line-soft text-body">
            {[EMERGENCY_SERVICE.callOut, EMERGENCY_SERVICE.hourly].map((item) => (
              <div key={item.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt>
                  <span className="block text-ink">{item.label}</span>
                  <span className="block text-fine-print text-pewter">{item.unit}</span>
                </dt>
                <dd className="text-right">
                  <span className="block text-card-title text-ink">{item.price}</span>
                  <span className="block text-fine-print text-pewter">{item.net}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-fine-print text-pewter">
            Preise inkl. 19 % MwSt. Ersatzteile und Material berechnen wir gesondert nach Verbrauch. Am Telefon sagen
            wir Ihnen vorab, womit Sie rechnen können.
          </p>
        </div>
      </div>
    </section>
  )
}
