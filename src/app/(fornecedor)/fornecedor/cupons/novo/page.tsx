import { CouponForm } from '@/app/(fornecedor)/fornecedor/cupons/_components/coupon-form'
import { createCouponAction } from '@/app/(fornecedor)/fornecedor/cupons/actions'
import { PageHeader } from '@/app/(fornecedor)/_components/seller-shell'

export default function NovoCupomPage() {
  return (
    <>
      <PageHeader title="Novo Cupom" backHref="/fornecedor/cupons" />

      <div className="w-full max-w-2xl bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6">
        <CouponForm action={createCouponAction} submitLabel="Criar Cupom" />
      </div>
    </>
  )
}
