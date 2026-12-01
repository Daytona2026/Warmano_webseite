// Cookie-Einwilligung aus dem Banner (localStorage), lesbar für Komponenten wie den LiveChat
export const COOKIE_CONSENT_KEY = 'warmano_cookie_consent'
export const CONSENT_EVENT = 'warmano:consent'
export const OPEN_SETTINGS_EVENT = 'warmano:cookie-settings'

const ONE_YEAR = 365 * 24 * 60 * 60 * 1000

export type CookieConsent = {
  necessary: boolean
  functional: boolean
  analytics: boolean
  timestamp: number
}

export function readConsent(): CookieConsent | null {
  try {
    const stored = localStorage.getItem(COOKIE_CONSENT_KEY)
    if (!stored) return null
    const parsed = JSON.parse(stored) as CookieConsent
    return Date.now() - parsed.timestamp < ONE_YEAR ? parsed : null
  } catch {
    return null
  }
}

export function subscribeConsent(onChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(CONSENT_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}
