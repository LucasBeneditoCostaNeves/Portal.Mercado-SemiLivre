import { notFound } from 'next/navigation'
import { getSession } from '@/lib/session'
import { listCoupons } from '@/services/coupon.service'
import { CouponForm } from '@/app/(fornecedor)/fornecedor/cupons/_components/coupon-form'
import {
  updateCouponAction,
  deactivateCouponAction,
} from '@/app/(fornecedor)/fornecedor/cupons/actions'
import { PageHeader } from '@/app/(fornecedor)/_components/seller-shell'

type Props = {
  params: Promise<{ id: string }>
}

export default async function EditarCupomPage({ params }: Props) {
  const { id } = await params
  const token = await getSession()

  let coupon = null
  try {
    const coupons = await listCoupons({}, token!)
    coupon = coupons.find((c) => c.id === id) ?? null
  } catch {
    coupon = null
  }

  if (!coupon) notFound()

  const boundAction = updateCouponAction.bind(null, id)
  const deactivateAction = deactivateCouponAction.bind(null, id)

  return (
    <>
      <PageHeader
        title={`Editar Cupom — ${coupon.code}`}
        backHref="/fornecedor/cupons"
      />

      <div className="w-full max-w-2xl bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-6">
        <CouponForm
          initialData={coupon}
          action={boundAction}
          submitLabel="Salvar Alterações"
        />

        {coupon.isActive && (
          <form action={deactivateAction}>
            <button
              type="submit"
              className="w-full py-3 rounded-xl press-feedback border border-red-500/40 text-[var(--color-danger-text)] font-semibold text-sm hover:bg-red-500/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-red-500"
            >
              Desativar Cupom
            </button>
          </form>
        )}
      </div>
    </>
  )
}
