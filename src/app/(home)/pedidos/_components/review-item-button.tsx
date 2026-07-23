'use client'

import { useState } from 'react'
import { Star } from 'lucide-react'
import { ReviewItemModal } from './review-item-modal'

export function ReviewItemButton({
  itemId,
  itemTitle,
}: {
  itemId: string
  itemTitle: string
}) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="press-feedback inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-[#2D3277] text-[#2D3277] hover:bg-[#2D3277]/5 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#2D3277]"
      >
        <Star size={14} aria-hidden="true" />
        Avaliar produto
      </button>

      {open && (
        <ReviewItemModal
          itemId={itemId}
          itemTitle={itemTitle}
          onClose={() => setOpen(false)}
          onSuccess={() => setOpen(false)}
        />
      )}
    </>
  )
}
