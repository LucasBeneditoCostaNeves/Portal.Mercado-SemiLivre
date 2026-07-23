'use client'

import { useActionState, useEffect, useRef, useState } from 'react'
import { Star } from 'lucide-react'
import { submitReviewAction, type ReviewActionState } from '../actions'

const INITIAL_STATE: ReviewActionState = {}

type Props = {
  itemId: string
  itemTitle: string
  onClose: () => void
  onSuccess: () => void
}

export function ReviewItemModal({ itemId, itemTitle, onClose, onSuccess }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [rating, setRating] = useState(0)
  const [hoverRating, setHoverRating] = useState(0)

  const action = submitReviewAction.bind(null, itemId)
  const [state, formAction, pending] = useActionState(action, INITIAL_STATE)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || dialog.open) return
    dialog.showModal()
  }, [])

  useEffect(() => {
    if (state.success) onSuccess()
  }, [state.success, onSuccess])

  function handleDialogClose() {
    if (!pending) onClose()
  }

  const displayedRating = hoverRating || rating

  return (
    <dialog
      ref={dialogRef}
      onClose={handleDialogClose}
      className="m-auto w-full max-w-md rounded-2xl p-0 shadow-xl backdrop:bg-black/50 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-[var(--color-border)]">
        <h2 className="text-base font-bold text-[var(--color-text-primary)]">
          Avaliar produto
        </h2>
        <button
          type="button"
          onClick={onClose}
          disabled={pending}
          className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
          aria-label="Fechar"
        >
          <span className="text-xl leading-none" aria-hidden="true">
            ×
          </span>
        </button>
      </div>

      <form action={formAction} className="flex flex-col gap-4 px-6 py-5">
        <p className="text-sm text-[var(--color-text-secondary)] line-clamp-2">
          {itemTitle}
        </p>

        {state.error && (
          <p className="text-sm text-red-600 bg-red-50 rounded-lg px-3 py-2">
            {state.error}
          </p>
        )}

        <div className="flex flex-col gap-1.5">
          <label className="text-xs font-semibold text-[var(--color-text-secondary)]">
            Sua nota
            <span className="text-red-500 ml-0.5">*</span>
          </label>
          <div
            className="flex items-center gap-1"
            role="radiogroup"
            aria-label="Nota de 1 a 5 estrelas"
          >
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={rating === value}
                aria-label={`${value} ${value === 1 ? 'estrela' : 'estrelas'}`}
                onClick={() => setRating(value)}
                onMouseEnter={() => setHoverRating(value)}
                onMouseLeave={() => setHoverRating(0)}
                className="press-feedback"
              >
                <Star
                  size={28}
                  className={
                    value <= displayedRating
                      ? 'fill-[var(--color-brand)] text-[var(--color-brand)]'
                      : 'text-[var(--color-border)]'
                  }
                />
              </button>
            ))}
          </div>
          <input type="hidden" name="rating" value={rating} />
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="comment"
            className="text-xs font-semibold text-[var(--color-text-secondary)]"
          >
            Comentário (opcional)
          </label>
          <textarea
            id="comment"
            name="comment"
            rows={4}
            maxLength={1000}
            placeholder="Conte como foi sua experiência com o produto"
            className="w-full px-3 py-2 text-sm rounded-lg border border-[var(--color-border)] bg-white text-[var(--color-text-primary)] placeholder:text-[var(--color-text-tertiary)] focus:outline-none focus:ring-1 focus:ring-[#2D3277] resize-none"
          />
        </div>

        <button
          type="submit"
          disabled={pending || rating === 0}
          className="w-full py-3 rounded-xl bg-[#2D3277] text-white font-bold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 disabled:cursor-not-allowed mt-1"
        >
          {pending ? 'Enviando...' : 'Enviar avaliação'}
        </button>
      </form>
    </dialog>
  )
}
