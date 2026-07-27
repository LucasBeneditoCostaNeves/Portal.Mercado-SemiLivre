import type { FulfillmentStatus } from '@/types/order'
import { fulfillmentLabel } from '@/lib/fulfillment'

const STYLES: Record<FulfillmentStatus, string> = {
  PENDING:
    'bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] border-[var(--color-border)]',
  IN_PRODUCTION:
    'bg-[var(--color-brand)]/15 text-[var(--color-brand-dark)] border-[var(--color-brand)]',
  SHIPPED:
    'bg-[var(--color-brand)] text-[var(--color-brand-dark)] border-[var(--color-brand)]',
  RECEIVED:
    'bg-[var(--color-success-text)]/15 text-[var(--color-success-text)] border-[var(--color-success-text)]',
}

export function StatusBadge({ status }: { status: FulfillmentStatus }) {
  return (
    <span
      className={`inline-flex items-center px-2.5 py-1 text-xs font-semibold rounded-full border ${STYLES[status]}`}
    >
      {fulfillmentLabel(status)}
    </span>
  )
}
