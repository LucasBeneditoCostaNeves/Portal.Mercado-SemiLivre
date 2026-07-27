'use client'

import { useTransition } from 'react'
import { toggleProductStatusAction } from '../actions'

type Props = {
  productId: string
  status: boolean
}

export function ProductStatusToggle({ productId, status }: Props) {
  const [isPending, startTransition] = useTransition()

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={() =>
        startTransition(() => {
          toggleProductStatusAction(productId, status)
        })
      }
      className={`press-feedback inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold transition-opacity disabled:opacity-50 ${
        status
          ? 'bg-[var(--color-success-text)]/15 text-[var(--color-success-text)]'
          : 'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border border-[var(--color-border)]'
      }`}
    >
      {status ? 'Ativo' : 'Inativo'}
    </button>
  )
}
