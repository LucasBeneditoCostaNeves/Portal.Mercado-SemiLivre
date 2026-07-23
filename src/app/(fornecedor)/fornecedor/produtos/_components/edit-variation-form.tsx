'use client'

import { useActionState, useEffect, useState } from 'react'
import { toast } from 'react-toastify'
import { Pencil } from 'lucide-react'
import {
  updateVariationAction,
  type UpdateVariationFormState,
} from '../actions'

const INITIAL_STATE: UpdateVariationFormState = {}

const fieldClass =
  'w-full px-3 py-2.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-dark)] transition'

type VariationData = {
  id: string
  title: string
  description: string
  price: number
  quantity: number
  discountPercentage: number
}

export function EditVariationForm({
  productId,
  variation,
  priceLabel,
}: {
  productId: string
  variation: VariationData
  priceLabel: string
}) {
  const action = updateVariationAction.bind(null, variation.id, productId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)
  const [open, setOpen] = useState(false)
  const [lastState, setLastState] = useState(state)

  if (state !== lastState) {
    setLastState(state)
    if (state.success) setOpen(false)
  }

  useEffect(() => {
    if (state.success && state.message) {
      toast.success(state.message)
    } else if (state.message) {
      toast.error(state.message)
    }
  }, [state])

  if (!open) {
    return (
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold text-[var(--color-text-primary)]">
            {variation.title}
          </p>
          <p className="text-xs text-[var(--color-text-secondary)]">
            {priceLabel} · Estoque: {variation.quantity}
            {variation.discountPercentage > 0 &&
              ` · ${variation.discountPercentage}% off`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="press-feedback inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[var(--color-surface-card)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-brand)]/15 transition-colors shrink-0"
        >
          <Pencil size={14} aria-hidden="true" />
          Editar
        </button>
      </div>
    )
  }

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <input
          name="title"
          type="text"
          required
          defaultValue={variation.title}
          placeholder="Título da variação"
          className={fieldClass}
        />
        {state.errors?.title && (
          <p className="text-xs text-[var(--color-danger-text)]">
            {state.errors.title[0]}
          </p>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <textarea
          name="description"
          required
          rows={2}
          defaultValue={variation.description}
          placeholder="Descrição"
          className={fieldClass}
        />
        {state.errors?.description && (
          <p className="text-xs text-[var(--color-danger-text)]">
            {state.errors.description[0]}
          </p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col gap-1">
          <input
            name="price"
            type="number"
            min={0}
            step={0.01}
            required
            defaultValue={variation.price}
            placeholder="Preço"
            className={fieldClass}
          />
          {state.errors?.price && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.price[0]}
            </p>
          )}
        </div>
        <div className="flex flex-col gap-1">
          <input
            name="quantity"
            type="number"
            min={0}
            step={1}
            required
            defaultValue={variation.quantity}
            placeholder="Estoque"
            className={fieldClass}
          />
          {state.errors?.quantity && (
            <p className="text-xs text-[var(--color-danger-text)]">
              {state.errors.quantity[0]}
            </p>
          )}
        </div>
        <input
          name="discountPercentage"
          type="number"
          min={0}
          max={100}
          step={1}
          defaultValue={variation.discountPercentage}
          placeholder="Desc. %"
          className={fieldClass}
        />
      </div>

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="px-3 py-2 text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]"
        >
          Cancelar
        </button>
        <button
          type="submit"
          className="press-feedback px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--color-brand-dark)] text-white hover:brightness-110 transition-all"
        >
          Salvar variação
        </button>
      </div>
    </form>
  )
}
