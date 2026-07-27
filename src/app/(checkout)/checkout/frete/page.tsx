import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getCart } from '@/services/cart.service'
import { quoteShipping } from '@/services/shipping.service'
import { CheckoutStepper } from '@/app/(checkout)/_components/checkout-stepper'
import { ShippingOptions } from './_components/shipping-options'
import { ShippingError } from './_components/shipping-error'

type Props = {
  searchParams: Promise<{
    addressId?: string
    cep?: string
    itens?: string
    coupon?: string
  }>
}

export default async function CheckoutShippingPage({ searchParams }: Props) {
  const token = await getSession()
  if (!token) redirect('/login')

  const { addressId, cep, itens, coupon } = await searchParams
  if (!addressId || !cep) redirect('/checkout/endereco')

  const cart = await getCart(token)
  const cartItemIds = itens ? itens.split(',').filter(Boolean) : []
  const items = cart.items
    .filter((item) => cartItemIds.length === 0 || cartItemIds.includes(item.id))
    .map((item) => ({ productVariationId: item.variationId, quantity: item.quantity }))

  let options: Awaited<ReturnType<typeof quoteShipping>> = []
  let error = false

  try {
    options = await quoteShipping(token, cep, items)
  } catch {
    error = true
  }

  return (
    <main className="max-w-xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
      <div className="flex justify-center">
        <CheckoutStepper currentStep="shipping" />
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
          Escolha o frete
        </h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Selecione a transportadora e o prazo de entrega.
        </p>
      </div>

      {error ? (
        <ShippingError />
      ) : (
        <ShippingOptions
          options={options}
          addressId={addressId}
          cartItemIds={cartItemIds}
          coupon={coupon}
        />
      )}
    </main>
  )
}
