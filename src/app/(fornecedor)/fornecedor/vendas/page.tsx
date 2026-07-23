import { redirect } from 'next/navigation'
import { BarChart3 } from 'lucide-react'
import { getSession } from '@/lib/session'
import { getSellerSalesSummary } from '@/services/seller-sales.service'
import type {
  SellerSalesPeriod,
  SellerSalesSummary,
} from '@/types/seller-sales'
import { PeriodSelector } from './_components/period-selector'
import { KpiCards } from './_components/kpi-cards'
import { TopProducts } from './_components/top-products'
import { EmptySales } from './_components/empty-sales'

const VALID_PERIODS: SellerSalesPeriod[] = ['7d', '30d', '90d']

type Props = {
  searchParams: Promise<{ period?: string }>
}

function resolvePeriod(value?: string): SellerSalesPeriod {
  return VALID_PERIODS.includes(value as SellerSalesPeriod)
    ? (value as SellerSalesPeriod)
    : '30d'
}

export default async function FornecedorVendasPage({ searchParams }: Props) {
  const token = await getSession()
  if (!token) redirect('/login')

  const { period: periodParam } = await searchParams
  const period = resolvePeriod(periodParam)

  let summary: SellerSalesSummary | null = null
  try {
    summary = await getSellerSalesSummary(token, period)
  } catch {
    summary = null
  }

  const hasSales = summary !== null && summary.orderCount > 0

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between gap-4 mb-6 flex-wrap">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
              <BarChart3
                size={20}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
                Minhas Vendas
              </h1>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Acompanhe o desempenho da sua loja
              </p>
            </div>
          </div>
          <PeriodSelector period={period} />
        </div>

        {summary && hasSales ? (
          <div className="flex flex-col gap-6">
            <KpiCards summary={summary} />
            {summary.topProducts.length > 0 && (
              <TopProducts products={summary.topProducts} />
            )}
          </div>
        ) : (
          <EmptySales />
        )}
      </main>
    </div>
  )
}
