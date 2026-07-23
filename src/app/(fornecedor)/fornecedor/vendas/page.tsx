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
import { PageHeader } from '../../_components/seller-shell'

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
    <>
      <PageHeader
        title="Minhas Vendas"
        description="Acompanhe o desempenho da sua loja"
        icon={
          <BarChart3
            size={20}
            className="text-[var(--color-brand-dark)]"
            aria-hidden="true"
          />
        }
        actions={<PeriodSelector period={period} />}
      />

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
    </>
  )
}
