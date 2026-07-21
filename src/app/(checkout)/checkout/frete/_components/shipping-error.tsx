'use client'

import { useRouter } from 'next/navigation'
import { PackageX } from 'lucide-react'

export function ShippingError() {
  const router = useRouter()

  return (
    <div className="flex flex-col items-center justify-center py-16 gap-4 text-center bg-white rounded-2xl border border-[var(--color-border)]">
      <PackageX
        size={36}
        className="text-[var(--color-text-tertiary)]"
        aria-hidden="true"
      />
      <p className="text-[var(--color-text-secondary)] text-sm">
        Não foi possível calcular o frete agora. Tente novamente em instantes.
      </p>
      <button
        type="button"
        onClick={() => router.refresh()}
        className="text-sm font-semibold text-[#2D3277] hover:underline"
      >
        Tentar novamente
      </button>
    </div>
  )
}
