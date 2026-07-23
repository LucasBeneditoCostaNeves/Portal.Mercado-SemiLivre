'use client'

import { useActionState, useEffect } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { toast } from 'react-toastify'
import { confirmReceiptAction, type ReceiveItemState } from '../actions'

const INITIAL_STATE: ReceiveItemState = {}

export function ConfirmReceiptButton({ itemId }: { itemId: string }) {
  const action = confirmReceiptAction.bind(null, itemId)
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE)

  useEffect(() => {
    if (state.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction}>
      <button
        type="submit"
        disabled={pending}
        className="press-feedback inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--color-brand)] text-[var(--color-brand-dark)] hover:bg-yellow-400 hover:shadow-md transition-all disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
      >
        <CheckCircle2 size={14} aria-hidden="true" />
        Confirmar recebimento
      </button>
    </form>
  )
}
