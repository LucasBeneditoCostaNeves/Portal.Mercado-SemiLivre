import Image from 'next/image'
import { redirect } from 'next/navigation'
import { ClipboardList, MapPin, Package, User } from 'lucide-react'
import { getSession } from '@/lib/session'
import { getSellerOrderItems } from '@/services/order-fulfillment.service'
import type { SellerOrderGroup, ShippingAddressSnapshot } from '@/types/order'
import { formatOrderDate } from '@/lib/fulfillment'
import { AdvanceStatusButton } from './_components/advance-status-button'
import { StatusBadge } from './_components/status-badge'
import { PageHeader } from '../../_components/seller-shell'

function formatAddress(address: ShippingAddressSnapshot): string | null {
  if (!address.street && !address.city) return null
  const line = [address.street, address.number].filter(Boolean).join(', ')
  const region = [address.city, address.state].filter(Boolean).join(' - ')
  return [line, address.complement, region, address.cep]
    .filter(Boolean)
    .join(' · ')
}

function OrderGroupCard({ group }: { group: SellerOrderGroup }) {
  const address = formatAddress(group.shippingAddress)

  return (
    <section className="bg-[var(--color-surface-card)] rounded-xl border border-[var(--color-border)] overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 px-5 py-3 border-b border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="flex items-center gap-2 min-w-0">
          <User
            size={15}
            className="text-[var(--color-text-secondary)] shrink-0"
            aria-hidden="true"
          />
          <span className="text-sm font-semibold text-[var(--color-text-primary)] truncate">
            {group.buyerName}
          </span>
        </div>
        <span className="text-xs text-[var(--color-text-tertiary)]">
          Pedido de {formatOrderDate(group.createdAt)}
        </span>
      </header>

      {address && (
        <div className="flex items-start gap-2 px-5 pt-3 text-xs text-[var(--color-text-secondary)]">
          <MapPin size={14} className="mt-0.5 shrink-0" aria-hidden="true" />
          <span>{address}</span>
        </div>
      )}

      <ul className="flex flex-col divide-y divide-[var(--color-border)]">
        {group.items.map((item) => (
          <li
            key={item.id}
            className="flex flex-wrap items-center gap-4 px-5 py-4"
          >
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

            <div className="flex items-center gap-3 ml-auto">
              <StatusBadge status={item.fulfillmentStatus} />
              <AdvanceStatusButton
                itemId={item.id}
                status={item.fulfillmentStatus}
              />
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
        <ClipboardList
          size={28}
          className="text-[var(--color-brand-dark)]"
          aria-hidden="true"
        />
      </span>
      <div className="flex flex-col gap-1">
        <p className="text-[var(--color-text-primary)] text-sm font-medium">
          Você ainda não recebeu pedidos.
        </p>
        <p className="text-[var(--color-text-secondary)] text-xs">
          Quando um cliente comprar seus produtos, os pedidos aparecerão aqui
          para você gerenciar a produção e o envio.
        </p>
      </div>
    </div>
  )
}

export default async function FornecedorPedidosPage() {
  const token = await getSession()
  if (!token) redirect('/login')

  let groups: SellerOrderGroup[] = []
  try {
    groups = await getSellerOrderItems(token)
  } catch {
    groups = []
  }

  return (
    <>
      <PageHeader
        title="Pedidos recebidos"
        description="Gerencie a produção e o envio dos itens vendidos"
        icon={
          <ClipboardList
            size={20}
            className="text-[var(--color-brand-dark)]"
            aria-hidden="true"
          />
        }
      />

      {groups.length > 0 ? (
        <div className="flex flex-col gap-5">
          {groups.map((group) => (
            <OrderGroupCard key={group.orderId} group={group} />
          ))}
        </div>
      ) : (
        <EmptyOrders />
      )}
    </>
  )
}
