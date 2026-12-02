'use client'

import { useActionState } from 'react'
import { submitCancellation, type CancellationState } from './actions'
import { buttonBase, buttonVariants } from '@/components/site/ButtonLink'
import { cn } from '@/lib/utils'

const inputClass =
  'mt-2 block min-h-11 w-full rounded-sm border border-line bg-canvas px-3 text-body text-ink placeholder:text-fog'

export default function CancellationForm() {
  const [state, formAction, pending] = useActionState<CancellationState, FormData>(submitCancellation, {})
  const values = state.values ?? {}

  return (
    <form action={formAction} className="mt-10 space-y-6">
      {state.error && (
        <p role="alert" className="rounded-sm border border-line p-4 text-body text-ink">
          {state.error}
        </p>
      )}

      <label className="block">
        <span className="text-body font-medium text-ink">Name</span>
        <input name="name" required autoComplete="name" defaultValue={values.name} className={inputClass} />
      </label>

      <label className="block">
        <span className="text-body font-medium text-ink">E-Mail</span>
        <input
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={values.email}
          className={inputClass}
        />
      </label>

      <label className="block">
        <span className="text-body font-medium text-ink">
          Vertragsnummer <span className="font-normal text-pewter">(optional)</span>
        </span>
        <input name="contract" defaultValue={values.contract} className={inputClass} />
      </label>

      <fieldset>
        <legend className="text-body font-medium text-ink">Kündigungszeitpunkt</legend>
        <label className="mt-3 flex min-h-11 items-center gap-3">
          <input
            type="radio"
            name="timing"
            value="next"
            defaultChecked={values.timing !== 'date'}
            className="size-4 accent-ink"
          />
          <span>Nächstmöglicher Zeitpunkt</span>
        </label>
        <label className="flex min-h-11 items-center gap-3">
          <input
            type="radio"
            name="timing"
            value="date"
            defaultChecked={values.timing === 'date'}
            className="size-4 accent-ink"
          />
          <span>Zu einem Datum</span>
        </label>
        <label className="mt-2 block pl-7">
          <span className="sr-only">Datum</span>
          <input name="date" type="date" defaultValue={values.date} className={cn(inputClass, 'mt-0 max-w-60')} />
        </label>
      </fieldset>

      <button
        type="submit"
        disabled={pending}
        className={cn(buttonBase, buttonVariants.primary, 'w-full disabled:opacity-60 md:w-auto md:min-w-60')}
      >
        Jetzt kündigen
      </button>
    </form>
  )
}
