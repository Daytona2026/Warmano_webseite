'use client'

import { useSyncExternalStore } from 'react'
import Script from 'next/script'
import { readConsent, subscribeConsent } from '@/lib/consent'

const ODOO_URL = 'https://warmano.odoo.com'

// Lädt den Odoo-LiveChat erst nach Einwilligung in funktionale Cookies
export default function OdooLiveChat() {
  const allowed = useSyncExternalStore(
    subscribeConsent,
    () => readConsent()?.functional ?? false,
    () => false,
  )

  if (!allowed) return null

  return <Script id="odoo-livechat" strategy="lazyOnload" src={`${ODOO_URL}/im_livechat/loader/1`} />
}
