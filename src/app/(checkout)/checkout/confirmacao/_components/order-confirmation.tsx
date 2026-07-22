'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { CircleCheck, Loader2, PackageX } from 'lucide-react'
import { getOrderStatusAction } from '../actions'
import type { Order } from '@/types/order'

type Props = {
  sessionId: string
}

const MAX_ATTEMPTS = 3
const RETRY_INTERVAL_MS = 3000

function formatCurrency(value: number) {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })
}

export function OrderConfirmation({ sessionId }: Props) {
  const [order, setOrder] = useState<Order | null>(null)
  const [failed, setFailed] = useState(false)
  const attemptsRef = useRef(0)

  useEffect(() => {
    let cancelled = false

    async function poll() {
      attemptsRef.current += 1
      const result = await getOrderStatusAction(sessionId)

      if (cancelled) return

      if (result.success) {
        setOrder(result.order)
        return
      }

      if (attemptsRef.current >= MAX_ATTEMPTS) {
        setFailed(true)
        return
      }

      setTimeout(poll, RETRY_INTERVAL_MS)
    }

    poll()

    return () => {
      cancelled = true
    }
  }, [sessionId])

  if (failed) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center bg-white rounded-2xl border border-[var(--color-border)]">
        <PackageX size={36} className="text-[var(--color-text-tertiary)]" aria-hidden="true" />
        <p className="text-[var(--color-text-secondary)] text-sm">
          Não conseguimos confirmar seu pedido agora. Se o pagamento foi concluído, entre em
          contato com o suporte.
        </p>
      </div>
    )
  }

  if (!order) {
    return (
      <div className="flex flex-col items-center justify-center py-16 gap-4 text-center bg-white rounded-2xl border border-[var(--color-border)]">
        <Loader2
          size={32}
          className="animate-spin text-[var(--color-text-tertiary)]"
          aria-hidden="true"
        />
        <p className="text-[var(--color-text-secondary)] text-sm">Processando seu pedido…</p>
      </div>
    )
  }

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-white p-5 flex flex-col gap-4">
      <div className="flex items-center gap-3 pb-4 border-b border-[var(--color-border)]">
        <CircleCheck size={28} className="text-emerald-500" aria-hidden="true" />
        <div>
          <p className="font-bold text-[var(--color-text-primary)]">Pedido confirmado</p>
          <p className="text-xs text-[var(--color-text-secondary)]">Pedido #{order.id}</p>
        </div>
      </div>

      <ul className="flex flex-col gap-3">
        {order.items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imageUrl}
              alt={item.title}
              className="w-12 h-12 rounded-lg object-cover border border-[var(--color-border)]"
            />
            <div className="flex-1 min-w-0 text-sm">
              <p className="font-semibold text-[var(--color-text-primary)] truncate">
                {item.title}
              </p>
              <p className="text-[var(--color-text-secondary)]">Qtd: {item.quantity}</p>
            </div>
            <span className="font-semibold text-[var(--color-text-primary)]">
              {formatCurrency(item.unitPrice * item.quantity)}
            </span>
          </li>
        ))}
      </ul>

      <div className="flex flex-col gap-1.5 pt-4 border-t border-[var(--color-border)] text-sm">
        <div className="flex justify-between text-[var(--color-text-secondary)]">
          <span>
            Frete — {order.shippingCarrier} {order.shippingService}
          </span>
          <span>{formatCurrency(order.shippingPrice)}</span>
        </div>
        <div className="flex justify-between font-bold text-base text-[var(--color-text-primary)] pt-1">
          <span>Total pago</span>
          <span>{formatCurrency(order.totalAmount)}</span>
        </div>
      </div>

      <Link
        href="/"
        className="text-sm text-center font-semibold text-[#2D3277] hover:underline pt-2"
      >
        Continuar comprando
      </Link>
    </div>
  )
}
