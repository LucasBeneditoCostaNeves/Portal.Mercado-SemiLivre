'use client'

import { useRouter } from 'next/navigation'
import { useTransition } from 'react'
import type { SellerSalesPeriod } from '@/types/seller-sales'

const OPTIONS: { value: SellerSalesPeriod; label: string }[] = [
  { value: '7d', label: '7 dias' },
  { value: '30d', label: '30 dias' },
  { value: '90d', label: '90 dias' },
]

export function PeriodSelector({ period }: { period: SellerSalesPeriod }) {
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  function handleSelect(value: SellerSalesPeriod) {
    if (value === period) return
    startTransition(() => {
      router.push(`/fornecedor/vendas?period=${value}`)
    })
  }

  return (
    <div
      role="group"
      aria-label="Período"
      className="inline-flex items-center gap-1 p-1 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)]"
    >
      {OPTIONS.map((option) => {
        const isActive = option.value === period
        return (
          <button
            key={option.value}
            type="button"
            onClick={() => handleSelect(option.value)}
            disabled={isPending}
            aria-pressed={isActive}
            className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)] disabled:opacity-60 ${
              isActive
                ? 'bg-[var(--color-brand)] text-[var(--color-brand-dark)] shadow-sm'
                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
            }`}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
