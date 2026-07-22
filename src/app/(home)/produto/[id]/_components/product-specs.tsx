'use client'

import { useSelectedVariation } from './product-purchase-panel'

function formatPrice(price: number) {
  return price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default function ProductSpecs() {
  const { variations, selectedVariationId, selectVariation } =
    useSelectedVariation()

  return (
    <section>
      <h2 className="text-base font-medium text-[var(--color-text-primary)] mb-1">
        Variações disponíveis
      </h2>
      <p className="text-xs text-[var(--color-text-secondary)] mb-3">
        Selecione uma opção para atualizar o preço
      </p>
      <div className="border border-[var(--color-border)] rounded-lg overflow-hidden">
        {variations.map((variation, index) => {
          const isSelected = variation.id === selectedVariationId
          const isAvailable = variation.quantity > 0

          return (
            <button
              key={variation.id}
              type="button"
              aria-pressed={isSelected}
              disabled={!isAvailable}
              onClick={() => selectVariation(variation.id)}
              className={`flex w-full items-center gap-3 px-3 py-2.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand)] ${
                index < variations.length - 1
                  ? 'border-b border-[var(--color-border)]'
                  : ''
              } ${isSelected ? 'bg-[var(--color-bg-elevated)]' : ''} ${
                isAvailable
                  ? 'cursor-pointer hover:bg-[var(--color-bg-secondary)]'
                  : 'cursor-not-allowed opacity-50'
              }`}
            >
              <span
                aria-hidden="true"
                className={`h-3.5 w-3.5 shrink-0 rounded-full border ${
                  isSelected
                    ? 'border-[var(--color-brand-dark)] bg-[var(--color-brand-dark)]'
                    : 'border-[var(--color-border)]'
                }`}
              />
              <span className="flex-1 text-xs font-medium text-[var(--color-text-secondary)]">
                {variation.title}
              </span>
              <span className="text-xs text-[var(--color-text-primary)]">
                {formatPrice(variation.price)}
              </span>
              <span className="text-xs text-[var(--color-text-secondary)] w-20 text-right">
                {isAvailable
                  ? `${variation.quantity} em estoque`
                  : 'Indisponível'}
              </span>
            </button>
          )
        })}
      </div>
    </section>
  )
}
