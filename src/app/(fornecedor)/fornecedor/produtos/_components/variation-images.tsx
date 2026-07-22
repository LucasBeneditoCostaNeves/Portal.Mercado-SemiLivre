'use client'

import Image from 'next/image'
import { useActionState, useEffect, useRef, useTransition } from 'react'
import { toast } from 'react-toastify'
import { ImagePlus, X } from 'lucide-react'
import { validateAvatarFile } from '@/lib/avatar-file'
import { resolveMediaUrl } from '@/lib/media-url'
import {
  removeVariationImageAction,
  uploadVariationImagesAction,
  type UploadActionState,
} from '../actions'
import type { ProductVariationImage } from '@/types/product-management'

const INITIAL_STATE: UploadActionState = {}

type Props = {
  productId: string
  variationId: string
  images: ProductVariationImage[]
}

export function VariationImages({
  productId,
  variationId,
  images,
}: Props) {
  const action = uploadVariationImagesAction.bind(null, variationId, productId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)
  const [isRemoving, startRemoving] = useTransition()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.error) toast.error(state.error)
    else if (state.success) toast.success('Imagens enviadas.')
  }, [state])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? [])
    if (files.length === 0) return

    for (const file of files) {
      const validationError = validateAvatarFile(file)
      if (validationError) {
        toast.error(validationError)
        event.target.value = ''
        return
      }
    }

    formRef.current?.requestSubmit()
  }

  return (
    <div className="flex flex-wrap gap-2">
      {images.map((image) => (
        <div
          key={image.id}
          className="relative w-16 h-16 rounded-lg overflow-hidden border border-[var(--color-border)] group"
        >
          <Image
            src={resolveMediaUrl(image.link)}
            alt=""
            width={64}
            height={64}
            className="w-full h-full object-cover"
            unoptimized
          />
          <button
            type="button"
            disabled={isRemoving}
            onClick={() =>
              startRemoving(() => {
                removeVariationImageAction(image.id, productId)
              })
            }
            aria-label="Remover imagem"
            className="absolute inset-0 flex items-center justify-center bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-100"
          >
            <X size={16} className="text-white" aria-hidden="true" />
          </button>
        </div>
      ))}

      <form ref={formRef} action={formAction}>
        <input
          ref={fileInputRef}
          type="file"
          name="images"
          multiple
          aria-label="Adicionar imagens da variação"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          aria-label="Adicionar imagens"
          className="w-16 h-16 rounded-lg border border-dashed border-[var(--color-border)] flex items-center justify-center text-[var(--color-text-tertiary)] hover:text-[var(--color-brand-dark)] hover:border-[var(--color-brand-dark)] transition-colors"
        >
          <ImagePlus size={18} aria-hidden="true" />
        </button>
      </form>
    </div>
  )
}
