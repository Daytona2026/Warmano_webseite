'use server'

import { redirect } from 'next/navigation'
import { createHelpdeskTicket } from '@/lib/odoo'

export type CancellationState = {
  error?: string
  values?: Record<string, string>
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Kündigung nach § 312k BGB: landet wie Support-Anfragen als Helpdesk-Ticket in Odoo
export async function submitCancellation(_prev: CancellationState, formData: FormData): Promise<CancellationState> {
  const values = {
    name: String(formData.get('name') ?? '').trim(),
    email: String(formData.get('email') ?? '').trim(),
    contract: String(formData.get('contract') ?? '').trim(),
    timing: String(formData.get('timing') ?? 'next'),
    date: String(formData.get('date') ?? ''),
  }

  if (!values.name || !EMAIL_PATTERN.test(values.email)) {
    return { error: 'Bitte geben Sie Ihren Namen und eine gültige E-Mail-Adresse an.', values }
  }
  if (values.timing === 'date' && !values.date) {
    return { error: 'Bitte wählen Sie ein Datum für die Kündigung.', values }
  }

  const receivedAt = new Date()
  const receivedLabel = receivedAt.toLocaleString('de-DE', {
    timeZone: 'Europe/Berlin',
    dateStyle: 'long',
    timeStyle: 'short',
  })
  const timingLabel =
    values.timing === 'date'
      ? `zum ${new Date(values.date).toLocaleDateString('de-DE', { timeZone: 'Europe/Berlin' })}`
      : 'zum nächstmöglichen Zeitpunkt'

  const result = await createHelpdeskTicket({
    partnerEmail: values.email,
    partnerName: values.name,
    subject: `Kündigung Wartungsvertrag${values.contract ? ` ${values.contract}` : ''}`,
    description: [
      `Kündigung über warmano.de/kuendigen`,
      `Eingang: ${receivedLabel}`,
      `Name: ${values.name}`,
      `E-Mail: ${values.email}`,
      `Vertragsnummer: ${values.contract || 'nicht angegeben'}`,
      `Kündigung ${timingLabel}`,
    ].join('\n'),
    priority: '2',
  })

  if (!result.success) {
    return {
      error:
        'Ihre Kündigung konnte gerade nicht übermittelt werden. Bitte versuchen Sie es erneut oder schreiben Sie an info@warmano.de.',
      values,
    }
  }

  const params = new URLSearchParams({
    nr: result.ticketNumber ?? '',
    eingang: receivedLabel,
    zeitpunkt: timingLabel,
  })
  redirect(`/kuendigen/bestaetigung?${params}`)
}
