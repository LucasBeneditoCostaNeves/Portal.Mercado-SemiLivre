'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Truck, Star } from 'lucide-react'
import { Product } from '@/domain/catalog/types'
import { recordProductClick } from '@/actions/history'
import type { SourcePage } from '@/types/history'
import FavoriteButton from './favorite-button'

function formatPrice(price: number) {
  const [intPart, decimalPart] = price.toFixed(2).split('.')
  const formatted = Number(intPart).toLocaleString('pt-BR')
  return { intPart: formatted, cents: decimalPart }
}

const badgeStyles: Record<NonNullable<Product['badge']>, string> = {
  OFERTA: 'bg-[var(--color-brand)] text-zinc-900',
  NOVO: 'bg-emerald-950 text-emerald-400',
}

type Props = {
  product: Product
  sourcePage?: SourcePage
  initialIsFavorite?: boolean
  initialFavoriteId?: string | null
  enterIndex?: number
}

export default function ProductCard({
  product,
  sourcePage = 'home',
  initialIsFavorite = false,
  initialFavoriteId = null,
  enterIndex,
}: Props) {
  const { intPart, cents } = formatPrice(product.price)

  function handleClick() {
    void recordProductClick(product.id, sourcePage)
  }

  const enterClass = enterIndex === undefined ? '' : 'enter-rise'
  const enterStyle =
    enterIndex === undefined
      ? undefined
      : ({ '--enter-index': enterIndex } as React.CSSProperties)

  return (
    <Link
      href={`/produto/${product.id}`}
      style={enterStyle}
      className={`group block h-full rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)] ${enterClass}`}
      onClick={handleClick}
    >
      <article className="h-full bg-[var(--color-surface-card)] border border-[var(--color-border)] rounded-xl p-3 flex flex-col gap-2 cursor-pointer transition-all group-hover:border-[var(--color-bg-elevated)] group-hover:shadow-lg group-hover:-translate-y-1">
        <div className="relative w-full aspect-square bg-[var(--color-bg-secondary)] rounded-lg overflow-hidden mb-1">
          <FavoriteButton
            productId={product.id}
            initialIsFavorite={initialIsFavorite}
            initialFavoriteId={initialFavoriteId}
            size="sm"
            className="absolute top-1.5 right-1.5 z-10 bg-[var(--color-surface-card)] rounded-full w-7 h-7 shadow-sm"
          />
          <Image
            src={product.imageUrl}
            alt={product.title}
            fill
            className="object-contain"
            sizes="(max-width: 1024px) 50vw, 25vw"
            unoptimized
          />
        </div>

        <div className="h-[18px]">
          {product.badge && (
            <span
              className={`text-[10px] font-medium px-1.5 py-0.5 rounded w-fit ${badgeStyles[product.badge]}`}
            >
              {product.badge}
            </span>
          )}
        </div>

        <p className="h-10 text-sm text-[var(--color-text-primary)] leading-snug line-clamp-2">
          {product.title}
        </p>

        <p className="text-lg font-medium text-[var(--color-text-primary)] leading-none">
          R$ {intPart}
          <sup className="text-xs font-normal">,{cents}</sup>
        </p>

        <p className="text-xs text-[var(--color-success-text)]">
          {product.installments}
        </p>

        {product.freeShipping && (
          <p className="text-xs text-[var(--color-success-text)] flex items-center gap-1">
            <Truck size={12} aria-hidden="true" />
            Frete grátis
          </p>
        )}

        <p className="text-xs text-[var(--color-text-secondary)] flex items-center gap-1 mt-auto">
          <Star size={12} fill="currentColor" aria-hidden="true" />
          {product.rating} ({product.reviewCount.toLocaleString('pt-BR')})
        </p>
      </article>
    </Link>
  )
}
