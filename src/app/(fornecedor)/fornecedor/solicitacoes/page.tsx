import Link from 'next/link'
import { HelpCircle } from 'lucide-react'
import { getSession } from '@/lib/session'
import { listSellerQuestions } from '@/services/product-question.service'
import { AnswerForm } from './_components/answer-form'

type Props = {
  searchParams: Promise<{ status?: string }>
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('pt-BR')
}

export default async function FornecedorSolicitacoesPage({ searchParams }: Props) {
  const { status } = await searchParams
  const filter = status === 'pending' || status === 'answered' ? status : undefined
  const token = await getSession()

  let questions: Awaited<ReturnType<typeof listSellerQuestions>> = []
  try {
    questions = await listSellerQuestions(filter, token!)
  } catch {
    questions = []
  }

  const tabs: Array<{ value: string; label: string; href: string }> = [
    { value: 'all', label: 'Todas', href: '/fornecedor/solicitacoes' },
    { value: 'pending', label: 'Pendentes', href: '/fornecedor/solicitacoes?status=pending' },
    { value: 'answered', label: 'Respondidas', href: '/fornecedor/solicitacoes?status=answered' },
  ]
  const activeTab = filter ?? 'all'

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
            <HelpCircle
              size={20}
              className="text-[var(--color-brand-dark)]"
              aria-hidden="true"
            />
          </span>
          <div>
            <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
              Solicitações
            </h1>
            <p className="text-xs text-[var(--color-text-secondary)]">
              Perguntas de clientes sobre os seus produtos
            </p>
          </div>
        </div>

        <div className="flex gap-1 p-1 mb-6 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl w-fit">
          {tabs.map((tab) => (
            <Link
              key={tab.value}
              href={tab.href}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${
                activeTab === tab.value
                  ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm'
                  : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
              }`}
            >
              {tab.label}
            </Link>
          ))}
        </div>

        {questions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)]">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand)]/15">
              <HelpCircle
                size={28}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <p className="text-[var(--color-text-primary)] text-sm font-medium">
              Nenhuma solicitação por aqui ainda.
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {questions.map((question) => (
              <div
                key={question.id}
                className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-5"
              >
                <div className="flex items-center justify-between gap-3 mb-2">
                  <p className="text-xs font-semibold text-[var(--color-text-tertiary)] uppercase tracking-wide">
                    {question.product.title}
                  </p>
                  <span className="text-xs text-[var(--color-text-secondary)]">
                    {formatDate(question.createdAt)}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-primary)]">
                  {question.question}
                </p>

                {question.answer ? (
                  <div className="mt-3 pl-4 border-l-2 border-[var(--color-brand)]">
                    <p className="text-xs font-semibold text-[var(--color-text-secondary)] mb-0.5">
                      Sua resposta
                    </p>
                    <p className="text-sm text-[var(--color-text-primary)]">
                      {question.answer}
                    </p>
                  </div>
                ) : (
                  <AnswerForm questionId={question.id} />
                )}
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  )
}
