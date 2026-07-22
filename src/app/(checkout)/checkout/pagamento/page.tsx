import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { getCart } from '@/services/cart.service'
import { getAddresses } from '@/services/address.service'
import { validateCoupon } from '@/services/coupon.service'
import { CheckoutStepper } from '@/app/(checkout)/_components/checkout-stepper'
import { PaymentSubmitButton } from './_components/payment-submit-button'

type Props = {
  searchParams: Promise<{
    addressId?: string
    shippingCarrier?: string
    shippingService?: string
    shippingDeliveryDays?: string
    shippingPrice?: string
    itens?: string
    coupon?: string
  }>
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export default async function CheckoutPaymentPage({ searchParams }: Props) {
  const token = await getSession()
  if (!token) redirect('/login')

  const {
    addressId,
    shippingCarrier,
    shippingService,
    shippingDeliveryDays,
    shippingPrice,
    itens,
    coupon,
  } = await searchParams

  if (!addressId || !shippingCarrier || !shippingService || !shippingPrice) {
    redirect('/checkout/frete')
  }

  const cartItemIds = itens ? itens.split(',').filter(Boolean) : []
  const shippingPriceNumber = Number(shippingPrice)

  const [cart, addresses] = await Promise.all([getCart(token), getAddresses(token)])
  const items = cart.items.filter(
    (item) => cartItemIds.length === 0 || cartItemIds.includes(item.id)
  )
  const address = addresses.find((a) => a.id === addressId)

  const itemsTotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  const appliedCoupon = coupon
    ? await validateCoupon({ code: coupon, cartItemIds }, token).catch(() => null)
    : null

  const total = itemsTotal + shippingPriceNumber - (appliedCoupon?.discountAmount ?? 0)

  return (
    <main className="max-w-xl mx-auto px-4 sm:px-6 py-10 flex flex-col gap-8">
      <div className="flex justify-center">
        <CheckoutStepper currentStep="payment" />
      </div>

      <div>
        <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">Pagamento</h1>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Revise seu pedido antes de pagar.
        </p>
      </div>

      <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 flex flex-col gap-4">
        {address && (
          <div className="text-sm text-[var(--color-text-secondary)] pb-4 border-b border-[var(--color-border)]">
            <span className="font-semibold text-[var(--color-text-primary)]">Entregar em: </span>
            {address.street}, {address.number} — {address.city}/{address.state}
          </div>
        )}

        <ul className="flex flex-col gap-3">
          {items.map((item) => (
            <li key={item.id} className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.productThumbnail}
                alt={item.productTitle}
                className="w-12 h-12 rounded-lg object-cover border border-[var(--color-border)]"
              />
              <div className="flex-1 min-w-0 text-sm">
                <p className="font-semibold text-[var(--color-text-primary)] truncate">
                  {item.productTitle}
                </p>
                <p className="text-[var(--color-text-secondary)]">Qtd: {item.quantity}</p>
              </div>
              <span className="font-semibold text-[var(--color-text-primary)]">
                {formatCurrency(item.price * item.quantity)}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex flex-col gap-1.5 pt-4 border-t border-[var(--color-border)] text-sm">
          <div className="flex justify-between text-[var(--color-text-secondary)]">
            <span>Produtos</span>
            <span>{formatCurrency(itemsTotal)}</span>
          </div>
          <div className="flex justify-between text-[var(--color-text-secondary)]">
            <span>
              Frete — {shippingCarrier} {shippingService}
              {shippingDeliveryDays ? ` (até ${shippingDeliveryDays} dias úteis)` : ''}
            </span>
            <span>{formatCurrency(shippingPriceNumber)}</span>
          </div>
          {appliedCoupon && (
            <div className="flex justify-between text-emerald-600">
              <span>Cupom ({appliedCoupon.code})</span>
              <span>− {formatCurrency(appliedCoupon.discountAmount)}</span>
            </div>
          )}
          <div className="flex justify-between font-bold text-base text-[var(--color-text-primary)] pt-1">
            <span>Total</span>
            <span>{formatCurrency(total)}</span>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-dashed border-[#2D3277] bg-[#2D3277]/5 px-4 py-3 text-sm text-[var(--color-text-secondary)]">
        <span className="font-semibold text-[#2D3277]">Ambiente de teste — </span>
        use o cartão <span className="font-mono">4242 4242 4242 4242</span>, qualquer data futura
        e CVC.
      </div>

      <PaymentSubmitButton
        payload={{
          addressId,
          cartItemIds: items.map((item) => item.id),
          shippingCarrier,
          shippingService,
          shippingPrice: shippingPriceNumber,
          couponCode: appliedCoupon?.code,
        }}
      />
    </main>
  )
}
