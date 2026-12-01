'use client'

import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import Link from 'next/link'
import { buttonBase, buttonVariants } from '@/components/site/ButtonLink'
import { cn } from '@/lib/utils'
import { CONSENT_EVENT, COOKIE_CONSENT_KEY, OPEN_SETTINGS_EVENT, readConsent, type CookieConsent } from '@/lib/consent'

export default function CookieBanner() {
  const [showBanner, setShowBanner] = useState(false)
  const [showSettings, setShowSettings] = useState(false)
  const [consent, setConsent] = useState<CookieConsent>({
    necessary: true, // Always true, can't be disabled
    functional: false,
    analytics: false,
    timestamp: 0,
  })

  // „Cookie-Einstellungen“ im Footer öffnet die Auswahl erneut (Widerruf jederzeit möglich)
  useEffect(() => {
    const open = () => {
      setConsent((prev) => readConsent() ?? prev)
      setShowSettings(true)
      setShowBanner(true)
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, open)
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, open)
  }, [])

  useEffect(() => {
    // Gültige Einwilligung (jünger als ein Jahr) vorhanden: kein Banner
    if (readConsent()) return
    // Small delay to prevent flash on page load
    const timer = setTimeout(() => setShowBanner(true), 1000)
    return () => clearTimeout(timer)
  }, [])

  const saveConsent = (newConsent: CookieConsent) => {
    const consentWithTimestamp = { ...newConsent, timestamp: Date.now() }
    localStorage.setItem(COOKIE_CONSENT_KEY, JSON.stringify(consentWithTimestamp))
    window.dispatchEvent(new Event(CONSENT_EVENT))
    setConsent(consentWithTimestamp)
    setShowBanner(false)
    setShowSettings(false)
  }

  const acceptAll = () => {
    saveConsent({
      necessary: true,
      functional: true,
      analytics: true,
      timestamp: Date.now(),
    })
  }

  const acceptNecessary = () => {
    saveConsent({
      necessary: true,
      functional: false,
      analytics: false,
      timestamp: Date.now(),
    })
  }

  const saveSettings = () => {
    saveConsent(consent)
  }

  if (!showBanner) return null

  const secondary = cn(buttonBase, buttonVariants.secondary)
  const primary = cn(buttonBase, buttonVariants.primary)

  return (
    <div className="fixed inset-x-0 bottom-0 z-100 p-4 sm:p-6" role="region" aria-label="Cookie-Hinweis">
      <div className="mx-auto max-w-content rounded-sm border border-line bg-canvas p-5 text-body text-graphite sm:p-6">
        {!showSettings && (
          <>
            <h2 className="text-card-title text-ink">Diese Website verwendet Cookies</h2>
            <p className="mt-2 max-w-[65ch]">
              Wir verwenden Cookies, um Ihnen die bestmögliche Erfahrung auf unserer Website zu bieten. Technisch
              notwendige Cookies sind für die Grundfunktionen der Website erforderlich. Weitere Informationen finden Sie
              in unserer{' '}
              <Link href="/datenschutz" className="text-ink underline underline-offset-4">
                Datenschutzerklärung
              </Link>
              .
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={() => setShowSettings(true)} className={secondary}>
                Einstellungen
              </button>
              <button type="button" onClick={acceptNecessary} className={secondary}>
                Nur notwendige
              </button>
              <button type="button" onClick={acceptAll} className={primary}>
                Alle akzeptieren
              </button>
            </div>
          </>
        )}

        {showSettings && (
          <>
            <div className="flex items-center justify-between">
              <h2 className="text-card-title text-ink">Cookie-Einstellungen</h2>
              <button
                type="button"
                onClick={() => setShowSettings(false)}
                className="-mr-2.5 inline-flex size-11 items-center justify-center rounded-sm text-ink"
                aria-label="Einstellungen schließen"
              >
                <X size={20} strokeWidth={1.5} aria-hidden />
              </button>
            </div>

            <div className="mt-4 divide-y divide-line-soft border-y border-line-soft">
              <ConsentRow
                title="Notwendige Cookies"
                text="Diese Cookies sind für die Grundfunktionen der Website erforderlich und können nicht deaktiviert werden."
                checked
                disabled
              />
              <ConsentRow
                title="Funktionale Cookies"
                text="Diese Cookies ermöglichen erweiterte Funktionen und Personalisierung, z.B. das Speichern Ihrer Einstellungen."
                checked={consent.functional}
                onChange={() => setConsent((prev) => ({ ...prev, functional: !prev.functional }))}
              />
              <ConsentRow
                title="Analyse-Cookies"
                text="Diese Cookies helfen uns zu verstehen, wie Besucher mit der Website interagieren, und ermöglichen uns, sie zu verbessern."
                checked={consent.analytics}
                onChange={() => setConsent((prev) => ({ ...prev, analytics: !prev.analytics }))}
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button type="button" onClick={acceptNecessary} className={secondary}>
                Nur notwendige
              </button>
              <button type="button" onClick={saveSettings} className={primary}>
                Auswahl speichern
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}

function ConsentRow({
  title,
  text,
  checked,
  disabled = false,
  onChange,
}: {
  title: string
  text: string
  checked: boolean
  disabled?: boolean
  onChange?: () => void
}) {
  return (
    <label className={cn('flex items-start justify-between gap-6 py-4', !disabled && 'cursor-pointer')}>
      <span>
        <span className="block font-medium text-ink">
          {title}
          {disabled && <span className="ml-2 text-fine-print text-pewter">Immer aktiv</span>}
        </span>
        <span className="mt-1 block">{text}</span>
      </span>
      {/* Toggle: Track ash, aktiver Knopf ink (Radius full nur hier erlaubt) */}
      <input
        type="checkbox"
        role="switch"
        checked={checked}
        disabled={disabled}
        onChange={onChange}
        className="peer sr-only"
      />
      <span
        aria-hidden
        className="mt-0.5 flex h-6 w-11 shrink-0 items-center rounded-full bg-ash p-1 transition-colors peer-checked:justify-end peer-checked:bg-ink peer-disabled:opacity-60 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink [&>span]:bg-fog peer-checked:[&>span]:bg-canvas"
      >
        <span className="size-4 rounded-full" />
      </span>
    </label>
  )
}
