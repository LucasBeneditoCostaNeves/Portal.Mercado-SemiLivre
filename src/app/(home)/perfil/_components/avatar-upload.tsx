'use client'

import Image from 'next/image'
import { useActionState, useEffect, useRef, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { toast } from 'react-toastify'
import { deleteAvatar, updateAvatar, type AvatarActionState } from '../actions'
import { Icon } from '@/components/ui/icon'
import { validateAvatarFile } from '@/lib/avatar-file'

const INITIAL_STATE: AvatarActionState = {}

type Props = {
  initialAvatarUrl: string | null
  name: string | null
}

function UploadButton({ onClick }: { onClick: () => void }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={pending}
      aria-label="Alterar foto de perfil"
      className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-[var(--color-brand)] text-[var(--color-brand-dark)] flex items-center justify-center shadow-md hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
    >
      {pending ? (
        <Icon name="loader-2" className="text-sm animate-spin" />
      ) : (
        <Icon name="camera" className="text-sm" />
      )}
    </button>
  )
}

function RemoveButton({ disabled }: { disabled: boolean }) {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={disabled || pending}
      className="text-xs text-[var(--color-text-secondary)] hover:text-[var(--color-danger-text)] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1"
    >
      <Icon name="trash" className="text-xs" />
      {pending ? 'Removendo...' : 'Remover foto'}
    </button>
  )
}

export function AvatarUpload({ initialAvatarUrl, name }: Props) {
  const [uploadState, uploadAction] = useActionState(
    updateAvatar,
    INITIAL_STATE
  )
  const [removeState, removeAction] = useActionState(
    deleteAvatar,
    INITIAL_STATE
  )

  const [avatarUrl, setAvatarUrl] = useState(initialAvatarUrl)
  const [previewUrl, setPreviewUrl] = useState<string | null>(null)
  const [lastUploadState, setLastUploadState] = useState(uploadState)
  const [lastRemoveState, setLastRemoveState] = useState(removeState)
  const formRef = useRef<HTMLFormElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const objectUrlRef = useRef<string | null>(null)

  if (uploadState !== lastUploadState) {
    setLastUploadState(uploadState)
    if (uploadState.avatarUrl) setAvatarUrl(uploadState.avatarUrl)
    setPreviewUrl(null)
  }

  if (removeState !== lastRemoveState) {
    setLastRemoveState(removeState)
    if (!removeState.error && removeState.avatarUrl === null) {
      setAvatarUrl(null)
    }
  }

  useEffect(() => {
    if (uploadState.error) toast.error(uploadState.error)
    else if (uploadState.avatarUrl) toast.success('Foto de perfil atualizada.')

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current)
      objectUrlRef.current = null
    }
  }, [uploadState])

  useEffect(() => {
    if (removeState.error) toast.error(removeState.error)
    else if (removeState.avatarUrl === null)
      toast.success('Foto de perfil removida.')
  }, [removeState])

  function handleFileChange(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    if (!file) return

    const validationError = validateAvatarFile(file)
    if (validationError) {
      toast.error(validationError)
      event.target.value = ''
      return
    }

    if (objectUrlRef.current) URL.revokeObjectURL(objectUrlRef.current)
    const objectUrl = URL.createObjectURL(file)
    objectUrlRef.current = objectUrl
    setPreviewUrl(objectUrl)
    formRef.current?.requestSubmit()
  }

  const displayUrl = previewUrl ?? avatarUrl
  const initial = name ? name.charAt(0).toUpperCase() : null

  return (
    <div className="flex items-center gap-4">
      <div className="relative shrink-0">
        <div className="w-20 h-20 rounded-full bg-[var(--color-bg-secondary)] border border-[var(--color-border)] overflow-hidden flex items-center justify-center text-2xl font-bold text-[var(--color-text-secondary)]">
          {displayUrl ? (
            <Image
              src={displayUrl}
              alt="Foto de perfil"
              width={80}
              height={80}
              className="w-full h-full object-cover"
              unoptimized
            />
          ) : (
            (initial ?? <Icon name="user" className="text-2xl" />)
          )}
        </div>

        <form ref={formRef} action={uploadAction}>
          <input
            ref={fileInputRef}
            type="file"
            name="avatar"
            aria-label="Selecionar foto de perfil"
            accept="image/jpeg,image/png,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
          <UploadButton onClick={() => fileInputRef.current?.click()} />
        </form>
      </div>

      <form action={removeAction}>
        <RemoveButton disabled={!avatarUrl} />
      </form>
    </div>
  )
}
