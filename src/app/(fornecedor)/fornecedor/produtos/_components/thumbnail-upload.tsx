'use client'

import Image from 'next/image'
import { useActionState, useEffect, useRef, useState } from 'react'
import { toast } from 'react-toastify'
import { Camera, Package } from 'lucide-react'
import { validateAvatarFile } from '@/lib/avatar-file'
import { uploadThumbnailAction, type UploadActionState } from '../actions'
import { PLACEHOLDER_THUMBNAIL } from '../constants'

const INITIAL_STATE: UploadActionState = {}

type Props = {
  productId: string
  currentThumbnail: string
  resolvedThumbnailUrl: string | null
}

export function ThumbnailUpload({
  productId,
  currentThumbnail,
  resolvedThumbnailUrl,
}: Props) {
  const action = uploadThumbnailAction.bind(null, productId)
  const [state, formAction] = useActionState(action, INITIAL_STATE)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.error) toast.error(state.error)
    else if (state.success) toast.success('Imagem de capa atualizada.')
  }, [state])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const validationError = validateAvatarFile(file)
    if (validationError) {
      toast.error(validationError)
      event.target.value = ''
      return
    }

    setPreviewUrl(URL.createObjectURL(file))
    formRef.current?.requestSubmit()
  }

  const displayUrl = previewUrl ?? resolvedThumbnailUrl
  const hasRealThumbnail = currentThumbnail !== PLACEHOLDER_THUMBNAIL

  return (
    <div className="flex items-center gap-4">
      <div className="w-20 h-20 rounded-xl bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden flex items-center justify-center shrink-0">
        {displayUrl && (hasRealThumbnail || previewUrl) ? (
          <Image
            src={displayUrl}
            alt="Capa do produto"
            width={80}
            height={80}
            className="w-full h-full object-cover"
            unoptimized
          />
        ) : (
          <Package
            size={24}
            className="text-[var(--color-text-tertiary)]"
            aria-hidden="true"
          />
        )}
      </div>

      <form ref={formRef} action={formAction}>
        <input
          ref={fileInputRef}
          type="file"
          name="thumbnail"
          aria-label="Selecionar imagem de capa"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          className="sr-only"
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="press-feedback inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-primary)] hover:bg-[var(--color-brand)]/15 transition-colors"
        >
          <Camera size={14} aria-hidden="true" />
          {hasRealThumbnail ? 'Trocar capa' : 'Enviar capa'}
        </button>
      </form>
    </div>
  )
}
