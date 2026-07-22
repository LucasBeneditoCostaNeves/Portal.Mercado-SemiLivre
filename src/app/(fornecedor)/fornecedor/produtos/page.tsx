import Link from 'next/link'
import Image from 'next/image'
import { Package, Plus } from 'lucide-react'
import { getSession } from '@/lib/session'
import { listSellerProducts } from '@/services/product-management.service'
import { resolveMediaUrl } from '@/lib/media-url'
import { PLACEHOLDER_THUMBNAIL } from './constants'
import { ProductStatusToggle } from './_components/product-status-toggle'
import { ProductDeleteButton } from './_components/product-delete-button'

export default async function FornecedorProdutosPage() {
  const token = await getSession()

  let products: Awaited<ReturnType<typeof listSellerProducts>> = []
  try {
    products = await listSellerProducts(token!)
  } catch {
    products = []
  }

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-3">
            <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
              <Package
                size={20}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div>
              <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight">
                Meus Produtos
              </h1>
              <p className="text-xs text-[var(--color-text-secondary)]">
                {products.length}{' '}
                {products.length === 1 ? 'produto cadastrado' : 'produtos cadastrados'}
              </p>
            </div>
          </div>
          <Link
            href="/fornecedor/produtos/novo"
            className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-brand-dark)] text-white hover:brightness-110 hover:shadow-lg transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
          >
            <Plus size={16} aria-hidden="true" />
            <span className="hidden sm:inline">Novo Produto</span>
          </Link>
        </div>

        {products.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)]">
            <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand)]/15">
              <Package
                size={28}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <div className="flex flex-col gap-1">
              <p className="text-[var(--color-text-primary)] text-sm font-medium">
                Você ainda não anunciou nenhum produto.
              </p>
              <p className="text-[var(--color-text-secondary)] text-xs">
                Crie seu primeiro anúncio para começar a vender.
              </p>
            </div>
            <Link
              href="/fornecedor/produtos/novo"
              className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-brand)] text-[var(--color-brand-dark)] hover:bg-yellow-400 hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
            >
              <Plus size={16} aria-hidden="true" />
              Criar meu primeiro anúncio
            </Link>
          </div>
        ) : (
          <div className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm min-w-[640px]">
                <thead>
                  <tr className="bg-[var(--color-bg-secondary)] border-b border-[var(--color-border)] text-[var(--color-text-tertiary)] text-xs uppercase tracking-wide">
                    <th className="text-left px-4 py-3 font-semibold">Produto</th>
                    <th className="text-left px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3" />
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => (
                    <tr
                      key={product.id}
                      className="border-b border-[var(--color-border)] last:border-0 hover:bg-[var(--color-bg-secondary)] transition-colors"
                    >
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden flex items-center justify-center shrink-0">
                            {product.thumbnail === PLACEHOLDER_THUMBNAIL ? (
                              <Package
                                size={16}
                                className="text-[var(--color-text-tertiary)]"
                                aria-hidden="true"
                              />
                            ) : (
                              <Image
                                src={resolveMediaUrl(product.thumbnail)}
                                alt=""
                                width={40}
                                height={40}
                                className="w-full h-full object-cover"
                                unoptimized
                              />
                            )}
                          </div>
                          <Link
                            href={`/fornecedor/produtos/${product.id}`}
                            className="font-medium text-[var(--color-text-primary)] hover:underline"
                          >
                            {product.title}
                          </Link>
                        </div>
                      </td>
                      <td className="px-4 py-3">
                        <ProductStatusToggle
                          productId={product.id}
                          status={product.status}
                        />
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-end gap-4">
                          <Link
                            href={`/fornecedor/produtos/${product.id}`}
                            className="text-[var(--color-brand-dark)] hover:underline text-xs font-semibold rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
                          >
                            Editar
                          </Link>
                          <ProductDeleteButton productId={product.id} />
                        </div>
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
