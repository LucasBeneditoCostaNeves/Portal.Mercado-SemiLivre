import { Check } from 'lucide-react'
import type { FulfillmentItem } from '@/types/order'
import {
  FULFILLMENT_STEPS,
  fulfillmentStepDate,
  fulfillmentStepIndex,
  formatOrderDate,
} from '@/lib/fulfillment'

export function OrderStepper({
  item,
  orderCreatedAt,
}: {
  item: FulfillmentItem
  orderCreatedAt: string
}) {
  const currentIndex = fulfillmentStepIndex(item.fulfillmentStatus)

  return (
    <ol className="flex items-start">
      {FULFILLMENT_STEPS.map((step, index) => {
        const isDone = index <= currentIndex
        const isLast = index === FULFILLMENT_STEPS.length - 1
        const date = isDone
          ? fulfillmentStepDate(item, step.status, orderCreatedAt)
          : null

        return (
          <li key={step.status} className="flex-1 flex flex-col items-center">
            <div className="flex items-center w-full">
              <span
                className={`h-0.5 flex-1 ${
                  index === 0
                    ? 'bg-transparent'
                    : index <= currentIndex
                      ? 'bg-[var(--color-brand)]'
                      : 'bg-[var(--color-border)]'
                }`}
              />
              <span
                className={`flex items-center justify-center w-7 h-7 rounded-full shrink-0 border-2 ${
                  isDone
                    ? 'bg-[var(--color-brand)] border-[var(--color-brand)] text-[var(--color-brand-dark)]'
                    : 'bg-[var(--color-bg-secondary)] border-[var(--color-border)] text-[var(--color-text-tertiary)]'
                }`}
              >
                {isDone ? (
                  <Check size={14} aria-hidden="true" />
                ) : (
                  <span className="text-xs font-semibold">{index + 1}</span>
                )}
              </span>
              <span
                className={`h-0.5 flex-1 ${
                  isLast
                    ? 'bg-transparent'
                    : index < currentIndex
                      ? 'bg-[var(--color-brand)]'
                      : 'bg-[var(--color-border)]'
                }`}
              />
            </div>
            <span
              className={`mt-2 text-xs font-medium text-center ${
                index === currentIndex
                  ? 'text-[var(--color-text-primary)]'
                  : 'text-[var(--color-text-secondary)]'
              }`}
            >
              {step.label}
            </span>
            {date && (
              <span className="mt-0.5 text-xs text-[var(--color-text-tertiary)] text-center">
                {formatOrderDate(date)}
              </span>
            )}
          </li>
        )
      })}
    </ol>
  )
}
