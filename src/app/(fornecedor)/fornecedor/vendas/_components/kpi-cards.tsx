import { DollarSign, Package, Receipt, ShoppingBag } from 'lucide-react'
import type { SellerSalesSummary } from '@/types/seller-sales'

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function formatNumber(value: number) {
  return value.toLocaleString('pt-BR')
}

export function KpiCards({ summary }: { summary: SellerSalesSummary }) {
  const cards = [
    {
      icon: DollarSign,
      label: 'Faturamento',
      value: formatCurrency(summary.totalRevenue),
      highlight: true,
    },
    {
      icon: ShoppingBag,
      label: 'Pedidos',
      value: formatNumber(summary.orderCount),
    },
    {
      icon: Package,
      label: 'Itens vendidos',
      value: formatNumber(summary.itemsSold),
    },
    {
      icon: Receipt,
      label: 'Ticket médio',
      value: formatCurrency(summary.averageTicket),
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {cards.map(({ icon: Icon, label, value, highlight }) => (
        <div
          key={label}
          className={`flex flex-col gap-3 p-5 rounded-xl border transition-all ${
            highlight
              ? 'bg-[var(--color-brand)] border-[var(--color-brand-dark)]/20'
              : 'bg-[var(--color-surface-card)] border-[var(--color-border)]'
          }`}
        >
          <span
            className={`flex items-center justify-center w-9 h-9 rounded-lg ${
              highlight
                ? 'bg-[var(--color-brand-dark)]/10'
                : 'bg-[var(--color-brand)]/15'
            }`}
          >
            <Icon
              size={18}
              className="text-[var(--color-brand-dark)]"
              aria-hidden="true"
            />
          </span>
          <div>
            <p
              className={`text-xs font-medium ${
                highlight
                  ? 'text-[var(--color-brand-dark)]/80'
                  : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {label}
            </p>
            <p
              className={`text-lg font-bold leading-tight mt-0.5 ${
                highlight
                  ? 'text-[var(--color-brand-dark)]'
                  : 'text-[var(--color-text-primary)]'
              }`}
            >
              {value}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
