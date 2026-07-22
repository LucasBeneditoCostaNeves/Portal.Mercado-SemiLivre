'use client'

import { useState } from 'react'
import { Loader2 } from 'lucide-react'
import { startCheckoutAction } from '../actions'
import type { CreateCheckoutSessionPayload } from '@/types/order'

type Props = {
  payload: CreateCheckoutSessionPayload
}

export function PaymentSubmitButton({ payload }: Props) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function handleClick() {
    setPending(true)
    setError(null)

    const result = await startCheckoutAction(payload)

    if (!result.success) {
      setError(result.error)
      setPending(false)
      return
    }

    window.location.href = result.url
  }

  return (
    <div className="flex flex-col gap-3">
      {error && (
        <p className="text-sm text-red-600 text-center" role="alert">
          {error}
        </p>
      )}

      <button
        type="button"
        onClick={handleClick}
        disabled={pending}
        className="w-full py-4 rounded-2xl bg-[#FFE600] text-[#1a1a1a] font-bold text-base hover:bg-[#f0d800] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
      >
        {pending && <Loader2 size={18} className="animate-spin" aria-hidden="true" />}
        {pending ? 'Redirecionando…' : 'Pagar com Stripe'}
      </button>
    </div>
  )
}
