import { notFound } from 'next/navigation'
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
import { EditProductForm } from '../_components/edit-product-form'
import { EditVariationForm } from '../_components/edit-variation-form'
import { PageHeader } from '../../../_components/seller-shell'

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
    <div className="w-full max-w-2xl flex flex-col gap-6">
      <PageHeader
        title={product.title}
        backHref="/fornecedor/produtos"
        actions={
          <ProductStatusToggle productId={product.id} status={product.status} />
        }
      />

      <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] p-6 flex flex-col gap-4">
        <h2 className="text-sm font-semibold text-[var(--color-text-primary)]">
          Dados do produto
        </h2>
        <EditProductForm productId={product.id} title={product.title} />
      </section>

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
                <EditVariationForm
                  productId={product.id}
                  variation={{
                    id: variation.id,
                    title: variation.title,
                    description: variation.description,
                    price: variation.price,
                    quantity: variation.quantity,
                    discountPercentage: variation.discountPercentage,
                  }}
                  priceLabel={formatPrice(variation.price)}
                />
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
    </div>
  )
}
