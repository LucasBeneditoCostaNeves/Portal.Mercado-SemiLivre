'use client'

import { useActionState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { updateProductAction, type UpdateProductFormState } from '../actions'

const INITIAL_STATE: UpdateProductFormState = {}

const fieldClass =
  'w-full px-3 py-2.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-lg text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-dark)] transition'

export function EditProductForm({
  productId,
  title,
}: {
  productId: string
  title: string
}) {
  const action = updateProductAction.bind(null, productId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)

  useEffect(() => {
    if (state.success && state.message) {
      toast.success(state.message)
    } else if (state.message) {
      toast.error(state.message)
    }
  }, [state])

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <div className="flex flex-col gap-1">
        <label
          htmlFor="product-title"
          className="text-xs font-medium text-[var(--color-text-secondary)]"
        >
          Título
        </label>
        <input
          id="product-title"
          name="title"
          type="text"
          required
          defaultValue={title}
          className={fieldClass}
        />
        {state.errors?.title && (
          <p className="text-xs text-[var(--color-danger-text)]">
            {state.errors.title[0]}
          </p>
        )}
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          className="press-feedback px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--color-brand-dark)] text-white hover:brightness-110 transition-all"
        >
          Salvar alterações
        </button>
      </div>
    </form>
  )
}
