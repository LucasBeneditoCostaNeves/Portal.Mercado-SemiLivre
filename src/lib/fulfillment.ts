import type { FulfillmentItem, FulfillmentStatus } from '@/types/order'

export const FULFILLMENT_STEPS: {
  status: FulfillmentStatus
  label: string
}[] = [
  { status: 'PENDING', label: 'Pendente' },
  { status: 'IN_PRODUCTION', label: 'Em produção' },
  { status: 'SHIPPED', label: 'Enviado' },
  { status: 'RECEIVED', label: 'Recebido' },
]

export function fulfillmentStepIndex(status: FulfillmentStatus): number {
  return FULFILLMENT_STEPS.findIndex((step) => step.status === status)
}

export function fulfillmentLabel(status: FulfillmentStatus): string {
  return (
    FULFILLMENT_STEPS.find((step) => step.status === status)?.label ?? status
  )
}

export function fulfillmentStepDate(
  item: Pick<FulfillmentItem, 'inProductionAt' | 'shippedAt' | 'receivedAt'>,
  status: FulfillmentStatus,
  orderCreatedAt: string
): string | null {
  switch (status) {
    case 'PENDING':
      return orderCreatedAt
    case 'IN_PRODUCTION':
      return item.inProductionAt
    case 'SHIPPED':
      return item.shippedAt
    case 'RECEIVED':
      return item.receivedAt
  }
}

export function formatOrderDate(value: string | null): string {
  if (!value) return ''
  return new Date(value).toLocaleString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  })
}
