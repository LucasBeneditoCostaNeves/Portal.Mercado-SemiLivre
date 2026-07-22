import Link from 'next/link'
import { MessageCircleQuestion } from 'lucide-react'
import { getSession } from '@/lib/session'
import {
  listAnsweredQuestions,
  listMyQuestions,
} from '@/services/product-question.service'
import type { ProductQuestion } from '@/types/product-question'
import AskQuestionForm from './ask-question-form'

type Props = {
  productId: string
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR')
}

function mergeQuestions(
  answered: ProductQuestion[],
  mine: ProductQuestion[]
): ProductQuestion[] {
  const byId = new Map<string, ProductQuestion>()
  for (const question of answered) byId.set(question.id, question)
  for (const question of mine) byId.set(question.id, question)
  return Array.from(byId.values()).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  )
}

export default async function ProductQuestionsSection({ productId }: Props) {
  const token = await getSession()

  const [answered, mine] = await Promise.all([
    listAnsweredQuestions(productId).catch(() => []),
    token ? listMyQuestions(productId, token).catch(() => []) : Promise.resolve([]),
  ])

  const questions = mergeQuestions(answered, mine)

  return (
    <section className="flex flex-col gap-6 pt-6 border-t border-[var(--color-border)]">
      <h2 className="text-lg font-medium text-[var(--color-text-primary)]">
        Perguntas e respostas
      </h2>

      {questions.length === 0 ? (
        <div className="flex items-center gap-3 text-sm text-[var(--color-text-secondary)]">
          <MessageCircleQuestion size={18} aria-hidden="true" />
          Nenhuma pergunta ainda. Seja o primeiro a perguntar!
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {questions.map((question) => (
            <div
              key={question.id}
              className="flex flex-col gap-1 pb-4 border-b border-[var(--color-border)] last:border-0"
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-sm font-medium text-[var(--color-text-primary)]">
                  {question.question}
                </p>
                <span className="text-xs text-[var(--color-text-secondary)] shrink-0">
                  {formatDate(question.createdAt)}
                </span>
              </div>
              {question.answer ? (
                <p className="text-sm text-[var(--color-text-secondary)] pl-4 border-l-2 border-[var(--color-brand)]">
                  {question.answer}
                </p>
              ) : (
                <p className="text-xs text-[var(--color-text-tertiary)] italic">
                  Aguardando resposta do vendedor
                </p>
              )}
            </div>
          ))}
        </div>
      )}

      {token ? (
        <AskQuestionForm productId={productId} />
      ) : (
        <p className="text-sm text-[var(--color-text-secondary)]">
          <Link
            href="/login"
            className="text-[var(--color-brand-dark)] hover:underline font-medium"
          >
            Faça login
          </Link>{' '}
          para perguntar ao vendedor sobre este produto.
        </p>
      )}
    </section>
  )
}
