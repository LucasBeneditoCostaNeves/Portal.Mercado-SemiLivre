import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { getSession } from '@/lib/session'
import {
  listBrands,
  listProductCategories,
} from '@/services/product-management.service'
import { ProductCreateForm } from '../_components/product-create-form'

export default async function NovoProdutoPage() {
  const token = await getSession()

  const [categories, brands] = await Promise.all([
    listProductCategories(token!).catch(() => []),
    listBrands(token!).catch(() => []),
  ])

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center gap-3 mb-6">
          <Link
            href="/fornecedor/produtos"
            className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
          <h1 className="text-xl font-bold text-[var(--color-text-primary)]">
            Novo Produto
          </h1>
        </div>

        <div className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6">
          <ProductCreateForm categories={categories} brands={brands} />
        </div>
      </main>
    </div>
  )
}
