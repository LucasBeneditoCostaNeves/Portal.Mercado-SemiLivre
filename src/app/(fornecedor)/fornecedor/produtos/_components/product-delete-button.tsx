'use client'

import { useTransition } from 'react'
import { Trash2 } from 'lucide-react'
import { deleteProductAction } from '../actions'

type Props = {
  productId: string
}

export function ProductDeleteButton({ productId }: Props) {
  const [isPending, startTransition] = useTransition()

  function handleClick() {
    if (
      !confirm(
        'Excluir este produto definitivamente? Essa ação não pode ser desfeita.'
      )
    ) {
      return
    }
    startTransition(() => {
      deleteProductAction(productId)
    })
  }

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={handleClick}
      aria-label="Excluir produto"
      className="text-[var(--color-text-tertiary)] hover:text-[var(--color-danger-text)] transition-colors disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-danger-text)] rounded"
    >
      <Trash2 size={16} aria-hidden="true" />
    </button>
  )
}
