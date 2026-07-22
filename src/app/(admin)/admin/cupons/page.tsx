import Link from 'next/link'
import { Plus, Ticket } from 'lucide-react'
import { getSession } from '@/lib/session'
import { listCoupons } from '@/services/coupon.service'
import { CouponStatusBadge } from '@/components/coupon-status-badge'
import type { Coupon } from '@/types/coupon'

function formatDate(dateStr?: string) {
  if (!dateStr) return '—'
  return new Date(dateStr).toLocaleDateString('pt-BR')
}

function formatScope(coupon: Coupon) {
  if (coupon.scope === 'global') return 'Global'
  if (coupon.scope === 'seller') return `Seller ${coupon.sellerId}`
  return `Produto ${coupon.productId}`
}

export default async function AdminCuponsPage({
  searchParams,
}: {
  searchParams: Promise<{ scope?: string; sellerId?: string }>
}) {
  const { scope, sellerId } = await searchParams
  const token = await getSession()

  let coupons: Coupon[] = []
  try {
    coupons = await listCoupons(
      {
        scope: scope as Coupon['scope'] | undefined,
        sellerId,
      },
      token!
    )
  } catch {
    coupons = []
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
              <Ticket
                size={20}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
                Cupons
              </h1>
              <p className="text-xs text-[var(--color-text-secondary)]">
                Gestão de cupons da plataforma
              </p>
            </div>
          </div>
          <Link
            href="/admin/cupons/novo"
            className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-brand-dark)] text-white hover:brightness-110 hover:shadow-lg transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
          >
            <Plus size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Novo Cupom</span>
          </Link>
        </div>

        <div className="flex gap-2 mb-5 flex-wrap">
          {(['', 'global', 'seller', 'product'] as const).map((s) => {
            const isActive = (scope ?? '') === s
            return (
              <Link
                key={s}
                href={s ? `/admin/cupons?scope=${s}` : '/admin/cupons'}
                aria-current={isActive ? 'page' : undefined}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)] ${
                  isActive
                    ? 'bg-[var(--color-brand-dark)] text-white border-[var(--color-brand-dark)]'
                    : 'bg-[var(--color-surface-card)] text-[var(--color-text-secondary)] border-[var(--color-border)] hover:border-[var(--color-brand-dark)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {s === '' ? 'Todos' : s.charAt(0).toUpperCase() + s.slice(1)}
              </Link>
            )
          })}
        </div>

        {coupons.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)]">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand)]/15">
              <Ticket
                size={28}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <p className="text-[var(--color-text-secondary)] text-sm">
              Nenhum cupom encontrado para este filtro.
            </p>
          </div>
        ) : (
          <div className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[760px]">
                <thead>
                  <tr className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] text-[var(--color-text-tertiary)] text-xs uppercase tracking-wide">
                    <th className="text-left px-4 py-3 font-semibold">Código</th>
                    <th className="text-left px-4 py-3 font-semibold">
                      Desconto
                    </th>
                    <th className="text-left px-4 py-3 font-semibold">Escopo</th>
                    <th className="text-left px-4 py-3 font-semibold">
                      Criado por
                    </th>
                    <th className="text-left px-4 py-3 font-semibold">Usos</th>
                    <th className="text-left px-4 py-3 font-semibold">
                      Validade
                    </th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {coupons.map((coupon) => (
                    <tr
                      key={coupon.id}
                      className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-bg-secondary)] transition-colors"
                    >
                      <td className="px-4 py-3 font-mono font-semibold text-[var(--color-text-primary)]">
                        {coupon.code}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-primary)]">
                        {coupon.discountType === 'percentage'
                          ? `${coupon.discountValue}%`
                          : `R$ ${coupon.discountValue.toFixed(2)}`}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {formatScope(coupon)}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {coupon.createdByRole}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {coupon.usedCount}
                        {coupon.usageLimit ? ` / ${coupon.usageLimit}` : ''}
                      </td>
                      <td className="px-4 py-3 text-[var(--color-text-secondary)]">
                        {formatDate(coupon.expiresAt)}
                      </td>
                      <td className="px-4 py-3">
                        <CouponStatusBadge active={coupon.isActive} />
                      </td>
                      <td className="px-4 py-3 text-right">
                        <Link
                          href={`/admin/cupons/${coupon.id}`}
                          className="text-[var(--color-brand-dark)] hover:underline text-xs font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
                        >
                          Editar
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
