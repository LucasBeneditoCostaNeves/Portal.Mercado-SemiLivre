'use client'

import { useActionState, useRef } from 'react'
import { askQuestionAction, type AskQuestionFormState } from '../actions'

const INITIAL_STATE: AskQuestionFormState = {}

export default function AskQuestionForm({ productId }: { productId: string }) {
  const action = askQuestionAction.bind(null, productId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)
  const formRef = useRef<HTMLFormElement>(null)

  return (
    <form
      ref={formRef}
      action={async (formData) => {
        await formAction(formData)
        formRef.current?.reset()
      }}
      className="flex flex-col gap-2"
    >
      <label
        htmlFor="question"
        className="text-sm font-medium text-[var(--color-text-primary)]"
      >
        Ainda tem dúvidas? Pergunte ao vendedor
      </label>
      <div className="flex gap-2">
        <input
          id="question"
          name="question"
          type="text"
          required
          minLength={5}
          placeholder="Escreva sua pergunta..."
          className="flex-1 px-4 py-2.5 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-dark)] transition"
        />
        <button
          type="submit"
          className="press-feedback px-5 py-2.5 text-sm font-semibold rounded-xl bg-[var(--color-brand-dark)] text-white hover:brightness-110 transition-all shrink-0"
        >
          Perguntar
        </button>
      </div>
      {state.error && (
        <p role="alert" className="text-xs text-[var(--color-danger-text)]">
          {state.error}
        </p>
      )}
      {state.success && (
        <p className="text-xs text-[var(--color-text-secondary)]">
          Pergunta enviada! O vendedor vai responder em breve.
        </p>
      )}
    </form>
  )
}
