import type { Metadata } from 'next'
import { Store } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { SellerAuthTabs } from './_components/seller-auth-tabs'

export const metadata: Metadata = {
  title: 'Venda no Mercado Semilivre',
  description:
    'Crie sua conta de fornecedor ou acesse o painel para gerenciar seus produtos.',
}

export default function VenderPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
      <div className="flex justify-end px-4 py-4">
        <ThemeToggle />
      </div>

      <main className="flex-1 flex items-center justify-center px-4 pb-12">
        <div className="w-full max-w-[480px] flex flex-col gap-8">
          <div className="flex flex-col items-center gap-3 text-center">
            <span className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-brand)]">
              <Store
                size={22}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div>
              <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
                Venda no Mercado Semilivre
              </h1>
              <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                Crie sua conta de fornecedor para anunciar produtos, ou entre se
                já tem uma loja com a gente.
              </p>
            </div>
          </div>

          <div className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6">
            <SellerAuthTabs />
          </div>
        </div>
      </main>
    </div>
  )
}
