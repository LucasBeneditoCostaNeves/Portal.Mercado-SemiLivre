'use client'

import { useActionState, useEffect } from 'react'
import { toast } from 'react-toastify'
import { answerQuestionAction, type AnswerFormState } from '../actions'

const INITIAL_STATE: AnswerFormState = {}

export function AnswerForm({ questionId }: { questionId: string }) {
  const action = answerQuestionAction.bind(null, questionId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)

  useEffect(() => {
    if (state.error) toast.error(state.error)
  }, [state])

  return (
    <form action={formAction} className="flex flex-col gap-2 mt-3">
      <textarea
        name="answer"
        required
        rows={2}
        placeholder="Escreva sua resposta..."
        className="w-full px-3 py-2.5 bg-[var(--color-bg-primary)] border border-[var(--color-border)] rounded-lg text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand-dark)] transition"
      />
      {state.error && (
        <p className="text-xs text-[var(--color-danger-text)]">{state.error}</p>
      )}
      <button
        type="submit"
        className="press-feedback self-end px-4 py-2 text-xs font-semibold rounded-lg bg-[var(--color-brand-dark)] text-white hover:brightness-110 transition-all"
      >
        Responder
      </button>
    </form>
  )
}
