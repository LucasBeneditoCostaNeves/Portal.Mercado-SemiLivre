'use client'

import { useActionState, useEffect } from 'react'
import { ArrowRight } from 'lucide-react'
import { toast } from 'react-toastify'
import type { FulfillmentStatus } from '@/types/order'
import { advanceOrderItemAction, type AdvanceItemState } from '../actions'

const INITIAL_STATE: AdvanceItemState = {}

const NEXT_LABEL: Partial<Record<FulfillmentStatus, string>> = {
  PENDING: 'Marcar em produção',
  IN_PRODUCTION: 'Marcar como enviado',
}

export function AdvanceStatusButton({
  itemId,
  status,
}: {
  itemId: string
  status: FulfillmentStatus
}) {
  const label = NEXT_LABEL[status]
  const action = advanceOrderItemAction.bind(null, itemId)
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE)

  useEffect(() => {
    if (state.error) toast.error(state.error)
  }, [state])

  if (!label) return null

  return (
    <form action={formAction}>
      <button
        type="submit"
        disabled={pending}
        className="press-feedback inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--color-brand)] text-[var(--color-brand-dark)] hover:bg-yellow-400 hover:shadow-md transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
      >
        {label}
        <ArrowRight size={14} aria-hidden="true" />
      </button>
    </form>
  )
}
