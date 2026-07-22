import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { getSession } from '@/lib/session'
import { resolveMediaUrl } from '@/lib/media-url'
import {
  listProductVariations,
  listSellerProducts,
} from '@/services/product-management.service'
import { PLACEHOLDER_THUMBNAIL } from '../constants'
import { ThumbnailUpload } from '../_components/thumbnail-upload'
import { VariationImages } from '../_components/variation-images'
import { AddVariationForm } from '../_components/add-variation-form'
import { ProductStatusToggle } from '../_components/product-status-toggle'

type Props = {
  params: Promise<{ id: string }>
}

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default async function EditarProdutoPage({ params }: Props) {
  const { id } = await params
  const token = await getSession()

  let product = null
  let variations: Awaited<ReturnType<typeof listProductVariations>> = []
  try {
    const [products, allVariations] = await Promise.all([
      listSellerProducts(token!),
      listProductVariations(token!),
    ])
    product = products.find((p) => p.id === id) ?? null
    variations = allVariations.filter((v) => v.product_id === id)
  } catch {
    product = null
  }

  if (!product) notFound()

  return (
    <div className="min-h-screen bg-[var(--color-bg-primary)]">
      <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-6">
        <div className="flex items-center gap-3">
          <Link
            href="/fornecedor/produtos"
            className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
          <h1 className="text-xl font-bold text-[var(--color-text-primary)] flex-1 truncate">
            {product.title}
          </h1>
          <ProductStatusToggle productId={product.id} status={product.status} />
        </div>

        <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-4">
          <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
            Imagem de capa
          </h2>
          <ThumbnailUpload
            productId={product.id}
            currentThumbnail={product.thumbnail}
            resolvedThumbnailUrl={
              product.thumbnail === PLACEHOLDER_THUMBNAIL
                ? null
                : resolveMediaUrl(product.thumbnail)
            }
          />
        </section>

        <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
              Variações ({variations.length})
            </h2>
            <AddVariationForm productId={product.id} />
          </div>

          {variations.length === 0 ? (
            <p className="text-sm text-[var(--color-text-secondary)]">
              Nenhuma variação cadastrada.
            </p>
          ) : (
            <div className="flex flex-col gap-4">
              {variations.map((variation) => (
                <div
                  key={variation.id}
                  className="flex flex-col gap-3 p-4 bg-[var(--color-bg-secondary)] rounded-xl border border-[var(--color-border)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-[var(--color-text-primary)]">
                        {variation.title}
                      </p>
                      <p className="text-xs text-[var(--color-text-secondary)]">
                        {formatPrice(variation.price)} · Estoque: {variation.quantity}
                        {variation.discountPercentage > 0 &&
                          ` · ${variation.discountPercentage}% off`}
                      </p>
                    </div>
                  </div>
                  <VariationImages
                    productId={product.id}
                    variationId={variation.id}
                    images={variation.images}
                  />
                </div>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
