'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Check, PackageX, Truck } from 'lucide-react'
import type { ShippingOption } from '@/types/shipping'

type Props = {
  options: ShippingOption[]
  addressId: string
  cartItemIds: string[]
  coupon?: string
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function ShippingOptions({ options, addressId, cartItemIds, coupon }: Props) {
  const router = useRouter()
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  function handleContinue() {
    if (selectedIndex === null) return
    const option = options[selectedIndex]

    const params = new URLSearchParams()
    params.set('addressId', addressId)
    params.set('shippingCarrier', option.carrier)
    params.set('shippingService', option.service)
    params.set('shippingDeliveryDays', String(option.deliveryDays))
    params.set('shippingPrice', String(option.price))
    if (cartItemIds.length > 0) params.set('itens', cartItemIds.join(','))
    if (coupon) params.set('coupon', coupon)

    router.push(`/checkout/pagamento?${params.toString()}`)
  }

  if (options.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center bg-white rounded-2xl border border-[var(--color-border)]">
        <PackageX
          size={36}
          className="text-[var(--color-text-tertiary)]"
          aria-hidden="true"
        />
        <p className="text-[var(--color-text-secondary)] text-sm">
          Não há opções de frete disponíveis para este endereço.
        </p>
        <a
          href="/checkout/endereco"
          className="text-sm font-semibold text-[#2D3277] hover:underline"
        >
          Voltar e escolher outro endereço
        </a>
      </div>
    )
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        {options.map((option, index) => {
          const selected = selectedIndex === index

          return (
            <button
              key={`${option.carrier}-${option.service}`}
              type="button"
              onClick={() => setSelectedIndex(index)}
              aria-pressed={selected}
              className={[
                'w-full text-left rounded-2xl border-2 px-5 py-4 transition-all',
                selected
                  ? 'border-[#2D3277] bg-white shadow-sm'
                  : 'border-[var(--color-border)] bg-white hover:border-zinc-300',
              ].join(' ')}
            >
              <div className="flex items-center gap-4">
                <div
                  className={[
                    'w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors',
                    selected
                      ? 'border-emerald-500 bg-emerald-500'
                      : 'border-zinc-300 bg-white',
                  ].join(' ')}
                  aria-hidden="true"
                >
                  {selected && <Check size={10} className="text-white" />}
                </div>

                <Truck
                  size={16}
                  className={[
                    'shrink-0',
                    selected ? 'text-[#2D3277]' : 'text-[var(--color-text-tertiary)]',
                  ].join(' ')}
                  aria-hidden="true"
                />

                <div className="flex flex-col gap-0.5 text-sm flex-1 min-w-0">
                  <span className="font-semibold text-[var(--color-text-primary)] truncate">
                    {option.carrier} · {option.service}
                  </span>
                  <span className="text-[var(--color-text-secondary)] text-xs">
                    Chega em até {option.deliveryDays} dias úteis
                  </span>
                </div>

                <span className="font-bold text-[var(--color-text-primary)] shrink-0">
                  {formatCurrency(option.price)}
                </span>
              </div>
            </button>
          )
        })}
      </div>

      <div className="flex flex-col gap-3 mt-6">
        <button
          type="button"
          onClick={handleContinue}
          disabled={selectedIndex === null}
          className="w-full py-4 rounded-2xl bg-[#FFE600] text-[#1a1a1a] font-bold text-base hover:bg-[#f0d800] transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Continuar
        </button>

        <a
          href="/checkout/endereco"
          className="text-sm text-center text-[var(--color-text-tertiary)] hover:text-[var(--color-text-secondary)] transition-colors"
        >
          ← Voltar
        </a>
      </div>
    </>
  )
}
