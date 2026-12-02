'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ACCOUNT_URL, ENTRY_CHECK, PACKAGE } from '@/lib/site'
import { buttonBase, buttonVariants } from '@/components/site/ButtonLink'
import { cn } from '@/lib/utils'

const BRANDS = [
  'Viessmann',
  'Bosch',
  'Vaillant',
  'Daikin',
  'Mitsubishi Electric',
  'Panasonic',
  'Stiebel Eltron',
  'Buderus',
  'Andere',
]

const STEPS = ['Abo', 'Vertragsdaten', 'Abschluss']

const AGE_LABELS = {
  new: 'Bis 5 Jahre',
  old: 'Älter als 5 Jahre',
  unknown: 'Weiß ich nicht',
}

const MAINTENANCE_LABELS = {
  yes: 'Ja',
  no: 'Nein',
  unknown: 'Weiß ich nicht',
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const inputClass =
  'block min-h-11 w-full rounded-sm border border-line bg-canvas px-3 text-body text-ink placeholder:text-fog'

function euro(amount: number) {
  return new Intl.NumberFormat('de-DE', { style: 'currency', currency: 'EUR' }).format(amount)
}

// Buchungsstrecke (früher BookingWidget). Schnittstelle zu /api/booking unverändert.
// Feste Laufzeit 24 Monate (Maximum nach § 309 Nr. 9 a BGB); Verlängerung nur durch aktive Bestätigung.
export default function BookingFlow() {
  const [step, setStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [signUrl, setSignUrl] = useState<string | null>(null)
  const [portalUrl, setPortalUrl] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [form, setForm] = useState({
    paymentFrequency: 'yearly' as 'yearly' | 'monthly',
    brand: 'Viessmann',
    plz: '',
    city: '',
    street: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    // Eintrittscheck: Alter, letzte Wartung, bekannte Störungen
    age: '' as '' | 'new' | 'old' | 'unknown',
    lastMaintenance: '' as '' | 'yes' | 'no' | 'unknown',
    knownIssues: '' as '' | 'no' | 'yes',
    issueDetails: '',
    referredBy: '',
    remoteMonitoring: false,
    agbAccepted: false,
  })

  const update = <K extends keyof typeof form>(field: K, value: (typeof form)[K]) =>
    setForm((prev) => ({ ...prev, [field]: value }))

  const selected = PACKAGE
  const monthly = Math.round((selected.price / 12) * 100) / 100

  const entryCheckRequired = form.age !== 'new' || form.lastMaintenance !== 'yes' || form.knownIssues !== 'no'

  const isStep2Valid =
    form.brand !== '' &&
    form.age !== '' &&
    form.lastMaintenance !== '' &&
    form.knownIssues !== '' &&
    /^\d{5}$/.test(form.plz) &&
    form.city !== '' &&
    form.street !== '' &&
    form.firstName !== '' &&
    form.lastName !== '' &&
    EMAIL_PATTERN.test(form.email) &&
    form.phone.length >= 6

  const goTo = (next: number) => {
    setStep(next)
    document.getElementById('buchung')?.scrollIntoView({ block: 'start' })
  }

  const handleSubmit = async () => {
    if (!form.agbAccepted) return
    setIsSubmitting(true)
    setError(null)

    try {
      const response = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          firstName: form.firstName,
          lastName: form.lastName,
          email: form.email,
          phone: form.phone,
          street: form.street,
          zipCode: form.plz,
          city: form.city,
          package: PACKAGE.id,
          contractDuration: '2years',
          paymentFrequency: form.paymentFrequency,
          manufacturer: form.brand,
          heatPumpAge: AGE_LABELS[form.age as keyof typeof AGE_LABELS],
          lastMaintenance: MAINTENANCE_LABELS[form.lastMaintenance as keyof typeof MAINTENANCE_LABELS],
          knownIssues: form.knownIssues === 'yes' ? form.issueDetails || 'Ja (ohne Beschreibung)' : 'Nein',
          entryCheckRequired,
          referredBy: form.referredBy.trim() || undefined,
          remoteMonitoringInterest: form.remoteMonitoring,
        }),
      })
      const result = await response.json()

      if (result.success) {
        setIsSuccess(true)
        if (result.signUrl) setSignUrl(result.signUrl)
        if (result.portalUrl) setPortalUrl(result.portalUrl)
      } else {
        setError(result.error || 'Buchung fehlgeschlagen. Bitte versuchen Sie es erneut.')
      }
    } catch {
      setError('Netzwerkfehler. Bitte prüfen Sie Ihre Internetverbindung.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const summary = (
    <dl className="divide-y divide-line-soft border-y border-line-soft text-body">
      <SummaryRow label="Abo" value={selected.name} />
      <SummaryRow label="Laufzeit" value="24 Monate, endet ohne aktive Verlängerung" />
      <SummaryRow
        label="Preis"
        value={
          form.paymentFrequency === 'monthly'
            ? `${euro(monthly)} / Monat (${euro(selected.price)} / Jahr)`
            : `${euro(selected.price)} / Jahr`
        }
      />
      <SummaryRow label="Marke" value={form.brand} />
      {entryCheckRequired && (
        <SummaryRow label="Eintrittscheck" value={`erforderlich, einmalig ${ENTRY_CHECK.price}`} />
      )}
      {form.referredBy.trim() && <SummaryRow label="Empfohlen von" value={form.referredBy.trim()} />}
      <SummaryRow label="Adresse" value={`${form.street}, ${form.plz} ${form.city}`} />
      <SummaryRow label="Kontakt" value={`${form.firstName} ${form.lastName} · ${form.email} · ${form.phone}`} />
    </dl>
  )

  if (isSuccess) {
    return (
      <div id="buchung" className="scroll-mt-20">
        <h1 className="text-section-title text-ink">{signUrl ? 'Fast geschafft.' : 'Vielen Dank.'}</h1>
        <p className="mt-4 text-body-lg text-graphite">
          {signUrl
            ? 'Bitte unterschreiben Sie jetzt Ihren Wartungsvertrag digital. Danach erhalten Sie Zugang zum Kundenportal.'
            : 'Ihr Vertrag wurde erfolgreich erstellt. Sie erhalten in Kürze eine E-Mail mit Ihren Zugangsdaten.'}
        </p>

        <div className="mt-8">{summary}</div>

        {signUrl && (
          <a
            href={signUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonBase, buttonVariants.primary, 'mt-8 w-full md:w-auto md:min-w-60')}
          >
            Vertrag digital unterschreiben
          </a>
        )}

        <h2 className="mt-12 text-card-title text-ink">Ihr Kundenportal</h2>
        <p className="mt-2 text-body-lg text-graphite">
          {signUrl
            ? 'Nach der Unterschrift erhalten Sie Ihre Zugangsdaten per E-Mail. Im Portal können Sie einen Wartungstermin buchen, Support-Anfragen stellen und Verträge und Rechnungen einsehen.'
            : 'Sie erhalten Ihre Zugangsdaten per E-Mail. Im Portal können Sie einen Wartungstermin buchen, Support-Anfragen stellen und Verträge und Rechnungen einsehen.'}
        </p>
        <a
          href={portalUrl ?? ACCOUNT_URL}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonBase, buttonVariants.secondary, 'mt-6 w-full md:w-auto md:min-w-60')}
        >
          Zum Kundenportal
        </a>

        <p className="mt-8 text-fine-print text-pewter">Eine Bestätigung wurde an {form.email} gesendet.</p>
      </div>
    )
  }

  return (
    <div id="buchung" className="scroll-mt-20">
      <h1 className="text-section-title text-ink">Wartung buchen</h1>
      <p className="mt-2 text-body text-pewter">
        Schritt {step} von {STEPS.length} · {STEPS[step - 1]}
      </p>

      {step === 1 && (
        <div className="mt-10">
          <div className="rounded-sm border border-line p-6">
            <p className="flex items-baseline justify-between gap-4">
              <span className="text-card-title text-ink">{PACKAGE.name}</span>
              <span className="text-price text-ink">
                {PACKAGE.price} €<span className="text-body text-pewter"> / Jahr</span>
              </span>
            </p>
            <p className="mt-2 text-body text-pewter">{PACKAGE.services.join(' · ')}</p>
          </div>

          <fieldset className="mt-10">
            <legend className="text-card-title text-ink">Zahlweise</legend>
            {/* Segment-Toggle aus DESIGN.md */}
            <div className="mt-4 grid grid-cols-2 gap-1 rounded-sm bg-ash p-1">
              {(
                [
                  ['yearly', `Jährlich · ${euro(selected.price)}`],
                  ['monthly', `Monatlich · ${euro(monthly)}`],
                ] as const
              ).map(([value, label]) => (
                <label
                  key={value}
                  className="flex min-h-11 cursor-pointer items-center justify-center rounded-sm px-3 text-center text-button text-pewter transition-colors has-checked:bg-canvas has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink"
                >
                  <input
                    type="radio"
                    name="zahlweise"
                    value={value}
                    checked={form.paymentFrequency === value}
                    onChange={() => update('paymentFrequency', value)}
                    className="sr-only"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="button"
            onClick={() => goTo(2)}
            className={cn(buttonBase, buttonVariants.primary, 'mt-10 w-full')}
          >
            Weiter zu den Vertragsdaten
          </button>
        </div>
      )}

      {step === 2 && (
        <div className="mt-10 space-y-10">
          <label className="block">
            <span className="text-card-title text-ink">Marke der Wärmepumpe</span>
            <select
              value={form.brand}
              onChange={(e) => update('brand', e.target.value)}
              className={cn(inputClass, 'mt-4')}
            >
              {BRANDS.map((brand) => (
                <option key={brand}>{brand}</option>
              ))}
            </select>
          </label>

          <fieldset className="space-y-6">
            <legend className="text-card-title text-ink">Zustand der Anlage</legend>
            <ChoiceGroup
              label="Wie alt ist Ihre Wärmepumpe?"
              name="age"
              value={form.age}
              onChange={(v) => update('age', v)}
              options={Object.entries(AGE_LABELS) as [typeof form.age, string][]}
            />
            <ChoiceGroup
              label="Wurde sie in den letzten 12 Monaten gewartet?"
              name="lastMaintenance"
              value={form.lastMaintenance}
              onChange={(v) => update('lastMaintenance', v)}
              options={Object.entries(MAINTENANCE_LABELS) as [typeof form.lastMaintenance, string][]}
            />
            <ChoiceGroup
              label="Sind Störungen bekannt?"
              name="knownIssues"
              value={form.knownIssues}
              onChange={(v) => update('knownIssues', v)}
              options={[
                ['no', 'Nein'],
                ['yes', 'Ja'],
              ]}
            />
            {form.knownIssues === 'yes' && (
              <Field label="Was fällt Ihnen auf? (optional)">
                <input
                  value={form.issueDetails}
                  onChange={(e) => update('issueDetails', e.target.value)}
                  className={inputClass}
                />
              </Field>
            )}
            {form.age && form.lastMaintenance && form.knownIssues && entryCheckRequired && (
              <div className="rounded-sm bg-ash p-5 text-body text-graphite">
                <p className="font-medium text-ink">Für Ihre Anlage ist ein Eintrittscheck nötig</p>
                <p className="mt-1">
                  Wir prüfen Ihre Wärmepumpe einmal vor Ort, bevor die Mitgliedschaft beginnt. Der Check kostet einmalig{' '}
                  {ENTRY_CHECK.price} inkl. MwSt. Ist die Anlage in Ordnung, beginnt Ihre Mitgliedschaft. Zeigt der
                  Check Mängel, nennen wir Ihnen vorab den Festpreis für die Reparatur.
                </p>
              </div>
            )}
          </fieldset>

          <fieldset>
            <legend className="text-card-title text-ink">Adresse der Wärmepumpe</legend>
            <p className="mt-1 text-body text-pewter">Service-Gebiet: München und Umland</p>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <Field label="PLZ" className="col-span-1">
                <input
                  inputMode="numeric"
                  autoComplete="postal-code"
                  maxLength={5}
                  value={form.plz}
                  onChange={(e) => update('plz', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Ort" className="col-span-2">
                <input
                  autoComplete="address-level2"
                  value={form.city}
                  onChange={(e) => update('city', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Straße und Hausnummer" className="col-span-3">
                <input
                  autoComplete="street-address"
                  value={form.street}
                  onChange={(e) => update('street', e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset>
            <legend className="text-card-title text-ink">Kontaktdaten</legend>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <Field label="Vorname">
                <input
                  autoComplete="given-name"
                  value={form.firstName}
                  onChange={(e) => update('firstName', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Nachname">
                <input
                  autoComplete="family-name"
                  value={form.lastName}
                  onChange={(e) => update('lastName', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="E-Mail" className="col-span-2">
                <input
                  type="email"
                  autoComplete="email"
                  value={form.email}
                  onChange={(e) => update('email', e.target.value)}
                  className={inputClass}
                />
              </Field>
              <Field label="Telefon" className="col-span-2">
                <input
                  type="tel"
                  autoComplete="tel"
                  value={form.phone}
                  onChange={(e) => update('phone', e.target.value)}
                  className={inputClass}
                />
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="text-card-title text-ink">Optional</legend>
            <Field label="Wurden Sie von einem Mitglied empfohlen? Name oder E-Mail">
              <input
                value={form.referredBy}
                onChange={(e) => update('referredBy', e.target.value)}
                className={inputClass}
              />
            </Field>
            <label className="flex cursor-pointer items-start gap-3 text-body text-graphite">
              <input
                type="checkbox"
                checked={form.remoteMonitoring}
                onChange={(e) => update('remoteMonitoring', e.target.checked)}
                className="mt-0.5 size-5 shrink-0 accent-ink"
              />
              <span>
                Für die Fernüberwachung vormerken. Sobald sie für Ihren Hersteller verfügbar ist, fragen wir Sie, ob Sie
                sie nutzen möchten. Unverbindlich.
              </span>
            </label>
          </fieldset>

          <div className="flex flex-col-reverse gap-3 md:flex-row">
            <button type="button" onClick={() => goTo(1)} className={cn(buttonBase, buttonVariants.secondary)}>
              Zurück
            </button>
            <button
              type="button"
              onClick={() => goTo(3)}
              disabled={!isStep2Valid}
              className={cn(
                buttonBase,
                buttonVariants.primary,
                'flex-1 disabled:cursor-not-allowed disabled:opacity-50',
              )}
            >
              Weiter zum Abschluss
            </button>
          </div>
          {!isStep2Valid && <p className="text-fine-print text-pewter">Bitte füllen Sie alle Felder aus.</p>}
        </div>
      )}

      {step === 3 && (
        <div className="mt-10">
          <h2 className="text-card-title text-ink">Ihre Vertragsübersicht</h2>
          <div className="mt-4">{summary}</div>

          <h2 className="mt-10 text-card-title text-ink">Nach der Buchung</h2>
          <ol className="mt-2 list-inside list-decimal text-body-lg text-graphite">
            {entryCheckRequired && <li>Termin für den Eintrittscheck abstimmen ({ENTRY_CHECK.price})</li>}
            <li>Vertrag digital unterschreiben</li>
            <li>Zugangsdaten zum Kundenportal erhalten</li>
            <li>Wartungstermin im Portal buchen</li>
          </ol>

          {error && (
            <p role="alert" className="mt-8 rounded-sm border border-line p-4 text-body text-ink">
              {error}
            </p>
          )}

          <label className="mt-8 flex cursor-pointer items-start gap-3 text-body text-graphite">
            <input
              type="checkbox"
              checked={form.agbAccepted}
              onChange={(e) => update('agbAccepted', e.target.checked)}
              className="mt-0.5 size-5 shrink-0 accent-ink"
            />
            <span>
              Ich akzeptiere die{' '}
              <Link href="/agb" className="text-ink underline underline-offset-4">
                AGB
              </Link>{' '}
              und die{' '}
              <Link href="/datenschutz" className="text-ink underline underline-offset-4">
                Datenschutzerklärung
              </Link>
              .
            </span>
          </label>

          <div className="mt-8 flex flex-col-reverse gap-3 md:flex-row">
            <button
              type="button"
              onClick={() => goTo(2)}
              disabled={isSubmitting}
              className={cn(buttonBase, buttonVariants.secondary)}
            >
              Zurück
            </button>
            <button
              type="button"
              onClick={handleSubmit}
              disabled={!form.agbAccepted || isSubmitting}
              className={cn(
                buttonBase,
                buttonVariants.primary,
                'flex-1 disabled:cursor-not-allowed disabled:opacity-50',
              )}
            >
              {isSubmitting ? 'Wird verarbeitet …' : 'Weiter zur Vertragsunterschrift'}
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <label className={cn('block', className)}>
      <span className="mb-1.5 block text-body text-graphite">{label}</span>
      {children}
    </label>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between gap-6 py-3">
      <dt className="shrink-0 text-pewter">{label}</dt>
      <dd className="text-right text-ink">{value}</dd>
    </div>
  )
}

function ChoiceGroup<T extends string>({
  label,
  name,
  value,
  onChange,
  options,
}: {
  label: string
  name: string
  value: T | ''
  onChange: (value: T) => void
  options: [T, string][]
}) {
  return (
    <div role="radiogroup" aria-label={label}>
      <p className="text-body text-graphite">{label}</p>
      <div className="mt-2 flex flex-wrap gap-1 rounded-sm bg-ash p-1">
        {options.map(([optionValue, optionLabel]) => (
          <label
            key={optionValue}
            className="flex min-h-11 flex-1 cursor-pointer items-center justify-center rounded-sm px-3 text-center text-button text-pewter transition-colors has-checked:bg-canvas has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-ink"
          >
            <input
              type="radio"
              name={name}
              value={optionValue}
              checked={value === optionValue}
              onChange={() => onChange(optionValue)}
              className="sr-only"
            />
            {optionLabel}
          </label>
        ))}
      </div>
    </div>
  )
}
