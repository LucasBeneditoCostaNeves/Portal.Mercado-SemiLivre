import type { Metadata } from 'next'
import { ThemeToggle } from '@/components/theme-toggle'
import { SellerAuthTabs } from './_components/seller-auth-tabs'
import { SellerMarketingPanel } from './_components/seller-marketing-panel'
import { SellerMobileBanner } from './_components/seller-mobile-banner'

export const metadata: Metadata = {
  title: 'Venda no Mercado Semilivre',
  description:
    'Crie sua conta de fornecedor ou acesse o painel para gerenciar seus produtos.',
}

export default function VenderPage() {
  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--color-brand)]">
      <SellerMobileBanner />

      <main className="flex-1 bg-[var(--color-bg-primary)] rounded-t-3xl lg:rounded-none flex items-center justify-center relative">
        <div className="absolute top-4 right-4">
          <ThemeToggle className="text-[var(--color-brand-dark)]" />
        </div>
        <div className="w-full max-w-[480px] px-6 lg:px-8 py-10 lg:py-12 flex flex-col gap-8">
          <div className="hidden lg:flex flex-col gap-1">
            <h1 className="text-2xl font-bold text-[var(--color-text-primary)]">
              Comece a vender hoje
            </h1>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Crie sua conta de fornecedor para anunciar produtos, ou entre se
              já tem uma loja com a gente.
            </p>
          </div>

          <SellerAuthTabs />
        </div>
      </main>

      <aside className="hidden lg:flex lg:w-1/2 bg-[var(--color-brand)]">
        <SellerMarketingPanel />
      </aside>
    </div>
  )
}
