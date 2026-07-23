import { getSession } from '@/lib/session'
import {
  listBrands,
  listProductCategories,
} from '@/services/product-management.service'
import { ProductCreateForm } from '../_components/product-create-form'
import { PageHeader } from '../../../_components/seller-shell'

export default async function NovoProdutoPage() {
  const token = await getSession()

  const [categories, brands] = await Promise.all([
    listProductCategories(token!).catch(() => []),
    listBrands(token!).catch(() => []),
  ])

  return (
    <>
      <PageHeader title="Novo Produto" backHref="/fornecedor/produtos" />

      <div className="w-full max-w-2xl bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6">
        <ProductCreateForm categories={categories} brands={brands} />
      </div>
    </>
  )
}
