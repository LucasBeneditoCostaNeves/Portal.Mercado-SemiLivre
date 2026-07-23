import Link from 'next/link'
import { Plus, TrendingUp } from 'lucide-react'

export function EmptySales() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)]">
      <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand)]/15">
        <TrendingUp
          size={28}
          className="text-[var(--color-brand-dark)]"
          aria-hidden="true"
        />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-[var(--color-text-primary)] text-sm font-medium">
          Ainda não há vendas neste período.
        </p>
        <p className="text-[var(--color-text-secondary)] text-xs">
          Divulgue seus anúncios e crie cupons para atrair compradores.
        </p>
      </div>
      <div className="flex items-center gap-3">
        <Link
          href="/fornecedor/produtos"
          className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-brand)] text-[var(--color-brand-dark)] hover:bg-yellow-400 hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
        >
          <Plus size={16} aria-hidden="true" />
          Gerenciar produtos
        </Link>
        <Link
          href="/fornecedor/cupons"
          className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border border-[var(--color-border)] text-[var(--color-text-primary)] hover:border-[var(--color-brand-dark)] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
        >
          Criar cupom
        </Link>
      </div>
    </div>
  )
}
