import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Package, PackageSearch, Star } from 'lucide-react'
import { getSession } from '@/lib/session'
import { getMyOrders } from '@/services/order-fulfillment.service'
import type { CustomerOrder } from '@/types/order'
import { formatOrderDate } from '@/lib/fulfillment'
import Navbar from '../_components/navbar'
import { OrderStepper } from './_components/order-stepper'
import { ConfirmReceiptButton } from './_components/confirm-receipt-button'
import { ReviewItemButton } from './_components/review-item-button'

export const metadata: Metadata = {
  title: 'Meus Pedidos',
  description: 'Acompanhe o status e o rastreamento dos seus pedidos.',
}

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

function OrderCard({ order }: { order: CustomerOrder }) {
  return (
    <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <span className="text-xs text-[var(--color-text-secondary)]">
          Pedido de {formatOrderDate(order.createdAt)}
        </span>
        <span className="text-sm font-semibold text-[var(--color-text-primary)]">
          {formatCurrency(order.totalAmount)}
        </span>
      </header>

      <ul className="flex flex-col divide-y divide-[var(--color-border)]">
        {order.items.map((item) => (
          <li key={item.id} className="px-5 py-5">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 shrink-0 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden flex items-center justify-center">
                {item.imageUrl ? (
                  <Image
                    src={item.imageUrl}
                    alt=""
                    width={56}
                    height={56}
                    className="w-full h-full object-cover"
                    unoptimized
                  />
                ) : (
                  <Package
                    size={20}
                    className="text-[var(--color-text-tertiary)]"
                    aria-hidden="true"
                  />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-[var(--color-text-primary)] truncate">
                  {item.title}
                </p>
                <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
                  Quantidade: {item.quantity}
                </p>
              </div>
              {item.fulfillmentStatus === 'SHIPPED' && (
                <ConfirmReceiptButton itemId={item.id} />
              )}
              {item.fulfillmentStatus === 'RECEIVED' &&
                (item.reviewed ? (
                  <span className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)]">
                    <Star
                      size={14}
                      className="fill-[var(--color-brand)] text-[var(--color-brand)]"
                      aria-hidden="true"
                    />
                    Você avaliou: {item.reviewRating}/5
                  </span>
                ) : (
                  <ReviewItemButton itemId={item.id} itemTitle={item.title} />
                ))}
            </div>

            <div className="mt-5 px-2">
              <OrderStepper item={item} orderCreatedAt={order.createdAt} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

function EmptyOrders() {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4 text-center bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)]">
      <span className="flex items-center justify-center w-16 h-16 rounded-full bg-[var(--color-brand)]/15">
        <PackageSearch
          size={28}
          className="text-[var(--color-brand-dark)]"
          aria-hidden="true"
        />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-[var(--color-text-primary)] text-sm font-medium">
          Você ainda não fez nenhum pedido.
        </p>
        <p className="text-[var(--color-text-secondary)] text-xs">
          Explore o catálogo e faça sua primeira compra.
        </p>
      </div>
      <Link
        href="/"
        className="press-feedback inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[var(--color-brand)] text-[var(--color-brand-dark)] hover:bg-yellow-400 hover:shadow-lg transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
      >
        Explorar produtos
      </Link>
    </div>
  )
}

export default async function PedidosPage() {
  const token = await getSession()
  if (!token) redirect('/login')

  let orders: CustomerOrder[] = []
  try {
    orders = await getMyOrders(token)
  } catch {
    orders = []
  }

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[var(--color-bg-secondary)]">
        <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          <h1 className="text-xl font-bold text-[var(--color-text-primary)] mb-4">
            Meus Pedidos
          </h1>

          {orders.length > 0 ? (
            <div className="flex flex-col gap-5">
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          ) : (
            <EmptyOrders />
          )}
        </main>
      </div>
    </>
  )
}
