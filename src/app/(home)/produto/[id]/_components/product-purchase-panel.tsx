'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'
import type { ProductVariationDetail } from '@/domain/catalog/types'

type SelectedVariationContextValue = {
  variations: ProductVariationDetail[]
  selectedVariationId: string
  selectedVariation: ProductVariationDetail | undefined
  selectVariation: (variationId: string) => void
}

const SelectedVariationContext =
  createContext<SelectedVariationContextValue | null>(null)

function pickInitialVariationId(variations: ProductVariationDetail[]) {
  return (
    variations.find((variation) => variation.quantity > 0)?.id ??
    variations[0]?.id ??
    ''
  )
}

type Props = {
  variations: ProductVariationDetail[]
  children: ReactNode
}

export default function ProductPurchasePanel({ variations, children }: Props) {
  const [selectedVariationId, setSelectedVariationId] = useState(() =>
    pickInitialVariationId(variations)
  )

  const selectedVariation = variations.find(
    (variation) => variation.id === selectedVariationId
  )

  return (
    <SelectedVariationContext.Provider
      value={{
        variations,
        selectedVariationId,
        selectedVariation,
        selectVariation: setSelectedVariationId,
      }}
    >
      {children}
    </SelectedVariationContext.Provider>
  )
}

export function useSelectedVariation() {
  const context = useContext(SelectedVariationContext)
  if (!context) {
    throw new Error(
      'useSelectedVariation must be used within ProductPurchasePanel'
    )
  }
  return context
}
