import Image from 'next/image'
import Link from 'next/link'
import { Package, Trophy } from 'lucide-react'
import type { SellerTopProduct } from '@/types/seller-sales'
import { PLACEHOLDER_THUMBNAIL } from '../../produtos/constants'

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export function TopProducts({ products }: { products: SellerTopProduct[] }) {
  const maxQuantity = Math.max(...products.map((p) => p.quantitySold), 1)

  return (
    <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-5">
      <div className="flex items-center gap-2 mb-5">
        <Trophy
          size={18}
          className="text-[var(--color-brand-dark)]"
          aria-hidden="true"
        />
        <h2 className="text-sm font-bold text-[var(--color-text-primary)]">
          Produtos mais vendidos
        </h2>
      </div>

      <ol className="flex flex-col gap-4">
        {products.map((product, index) => (
          <li key={product.productId} className="flex items-center gap-3">
            <span className="flex items-center justify-center w-6 h-6 shrink-0 rounded-full bg-[var(--color-brand)] text-[var(--color-brand-dark)] text-xs font-bold">
              {index + 1}
            </span>

            <div className="w-11 h-11 shrink-0 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden flex items-center justify-center">
              {product.thumbnail === PLACEHOLDER_THUMBNAIL ? (
                <Package
                  size={18}
                  className="text-[var(--color-text-tertiary)]"
                  aria-hidden="true"
                />
              ) : (
                <Image
                  src={product.thumbnail}
                  alt=""
                  width={44}
                  height={44}
                  className="w-full h-full object-cover"
                  unoptimized
                />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-baseline justify-between gap-3">
                <Link
                  href={`/fornecedor/produtos/${product.productId}`}
                  className="text-sm font-medium text-[var(--color-text-primary)] truncate hover:underline"
                >
                  {product.title}
                </Link>
                <span className="text-xs font-semibold text-[var(--color-text-secondary)] shrink-0">
                  {product.quantitySold} vend.
                </span>
              </div>
              <div className="flex items-center gap-3 mt-1.5">
                <div className="flex-1 h-1.5 rounded-full bg-[var(--color-bg-secondary)] overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--color-brand)]"
                    style={{
                      width: `${(product.quantitySold / maxQuantity) * 100}%`,
                    }}
                  />
                </div>
                <span className="text-xs text-[var(--color-text-tertiary)] shrink-0">
                  {formatCurrency(product.revenue)}
                </span>
              </div>
            </div>
          </li>
        ))}
      </ol>
    </section>
  )
}
