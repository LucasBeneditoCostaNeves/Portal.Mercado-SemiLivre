'use client'

import { useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { toast } from 'react-toastify'
import { Truck } from 'lucide-react'
import type { ProductDetail } from '@/domain/catalog/types'
import { addToCart } from '@/app/(home)/carrinho/actions'
import { useSelectedVariation } from './product-purchase-panel'

type Props = Pick<ProductDetail, 'installments' | 'freeShipping'>

function formatPrice(price: number) {
  const [intPart, decimalPart] = price.toFixed(2).split('.')
  return {
    intPart: Number(intPart).toLocaleString('pt-BR'),
    cents: decimalPart,
  }
}

export default function PriceBox({ installments, freeShipping }: Props) {
  const router = useRouter()
  const { selectedVariationId, selectedVariation } = useSelectedVariation()
  const [isAddingToCart, startAddToCart] = useTransition()
  const [isBuyingNow, startBuyNow] = useTransition()

  const isDisabled = !selectedVariationId || isAddingToCart || isBuyingNow

  function handleAddToCart() {
    startAddToCart(async () => {
      const result = await addToCart(selectedVariationId, 1)
      if (result?.error) {
        toast.error(result.error)
      } else {
        toast.success('Produto adicionado ao carrinho! 🛒')
      }
    })
  }

  function handleBuyNow() {
    startBuyNow(async () => {
      const result = await addToCart(selectedVariationId, 1)
      if (result?.error || !result?.cartItemId) {
        toast.error(result?.error ?? 'Não foi possível continuar a compra')
        return
      }
      router.push(`/checkout/endereco?itens=${result.cartItemId}`)
    })
  }

  const { intPart, cents } = formatPrice(selectedVariation?.price ?? 0)

  return (
    <div className="border border-[var(--color-border)] rounded-xl p-4 flex flex-col gap-4 bg-[var(--color-surface-card)]">
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-3xl font-medium text-[var(--color-text-primary)] leading-none">
            R$ {intPart}
            <sup className="text-base font-normal">,{cents}</sup>
          </p>
          <p className="text-xs text-[var(--color-success-text)] mt-1">
            {installments}
          </p>
        </div>
      </div>

      {freeShipping && (
        <div className="flex items-center gap-2 bg-[#EAF3DE] text-[#3B6D11] rounded-md px-3 py-2 text-xs">
          <Truck size={14} aria-hidden="true" />
          <span>Frete grátis</span>
        </div>
      )}

      <div className="grid grid-cols-2 gap-3">
        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isDisabled}
          className="py-3 text-sm font-medium rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-bg-elevated)] transition-colors disabled:opacity-60"
        >
          {isAddingToCart ? 'Adicionando...' : 'Adicionar ao carrinho'}
        </button>
        <button
          type="button"
          onClick={handleBuyNow}
          disabled={isDisabled}
          className="py-3 text-sm font-medium rounded-lg bg-[#2D3277] text-[#FFE600] hover:opacity-90 transition-opacity disabled:opacity-60"
        >
          {isBuyingNow ? 'Processando...' : 'Comprar agora'}
        </button>
      </div>
    </div>
  )
}
