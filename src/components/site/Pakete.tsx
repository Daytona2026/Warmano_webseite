'use client'

import { Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { BOOKING_PATH, DEFAULT_PACKAGE, PACKAGES, isPackageId, type PackageId } from '@/lib/site'
import { buttonBase, buttonVariants } from '@/components/site/ButtonLink'
import { cn } from '@/lib/utils'

export default function Pakete() {
  return (
    <section id="pakete" className="scroll-mt-14 px-6 py-16 md:px-8 md:py-28">
      <div className="mx-auto max-w-content">
        <h2 className="text-center text-section-title text-ink">Paket wählen</h2>
        {/* Ohne JS (und beim Vorrendern) ist Standard vorausgewählt */}
        <Suspense fallback={<PaketForm selected={DEFAULT_PACKAGE} />}>
          <PaketFormFromUrl />
        </Suspense>
      </div>
    </section>
  )
}

function PaketFormFromUrl() {
  const searchParams = useSearchParams()
  const fromUrl = searchParams.get('paket')
  const selected = isPackageId(fromUrl) ? fromUrl : DEFAULT_PACKAGE

  const select = (id: PackageId) => {
    // Auswahl in der URL halten (?paket=…), ohne neu zu laden oder zu scrollen
    const url = new URL(window.location.href)
    url.searchParams.set('paket', id)
    window.history.replaceState(null, '', url)
  }

  return <PaketForm selected={selected} onSelect={select} />
}

function PaketForm({ selected, onSelect }: { selected: PackageId; onSelect?: (id: PackageId) => void }) {
  return (
    <form action={BOOKING_PATH} method="get" className="mt-10 md:mt-12">
      <fieldset>
        <legend className="sr-only">Paket</legend>
        <div className="grid gap-4 md:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <label
              key={pkg.id}
              className={cn(
                'block cursor-pointer rounded-sm border border-line p-6 transition-colors',
                'has-checked:border-2 has-checked:border-accent has-checked:p-[23px]',
                'has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ink',
              )}
            >
              <input
                type="radio"
                name="paket"
                value={pkg.id}
                className="sr-only"
                {...(onSelect
                  ? { checked: selected === pkg.id, onChange: () => onSelect(pkg.id) }
                  : { defaultChecked: selected === pkg.id })}
              />
              <span className="block text-card-title text-ink">{pkg.name}</span>
              <span className="mt-1 block text-price text-ink">
                {pkg.price} €<span className="text-body text-pewter"> / Jahr</span>
              </span>
              {pkg.note && <span className="mt-1 block text-fine-print text-pewter">{pkg.note}</span>}
              <ul className="mt-3 space-y-1 text-body text-pewter">
                {pkg.services.map((service) => (
                  <li key={service}>{service}</li>
                ))}
              </ul>
            </label>
          ))}
        </div>
      </fieldset>

      {/* Mobil klebt der Button unten, solange der Pakete-Abschnitt im Bild ist */}
      <div className="sticky bottom-0 -mx-6 mt-8 bg-canvas px-6 py-3 md:static md:mx-0 md:bg-transparent md:p-0 md:text-center">
        <button type="submit" className={cn(buttonBase, buttonVariants.primary, 'w-full md:w-auto md:min-w-70')}>
          Weiter zur Buchung
        </button>
      </div>

      <p className="mt-4 text-center text-fine-print text-pewter">
        Preise inkl. MwSt. Anfahrt und Protokoll immer inklusive. Laufzeit [12] Monate, danach monatlich kündbar.
      </p>
    </form>
  )
}
