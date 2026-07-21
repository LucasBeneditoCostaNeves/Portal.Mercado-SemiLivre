'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Icon } from '@/components/ui/icon'
import { logout } from './actions'

const navLinkClass =
  'flex flex-col items-center gap-0.5 text-[var(--color-brand-dark)] px-2 py-1 rounded-lg hover:bg-black/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]'

type Props = {
  name: string | null
  initial: string | null
  avatarUrl: string | null
}

export function AccountMenu({ name, initial, avatarUrl }: Props) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!open) return

    function handleClickOutside(event: MouseEvent) {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-haspopup="menu"
        aria-expanded={open}
        className={navLinkClass}
      >
        <span className="w-7 h-7 rounded-full bg-[var(--color-white)] text-[var(--color-brand-black)] flex items-center justify-center text-sm font-bold overflow-hidden">
          {avatarUrl ? (
            <Image
              src={avatarUrl}
              alt=""
              width={28}
              height={28}
              className="w-full h-full object-cover"
              unoptimized
            />
          ) : (
            (initial ?? <Icon name="user" className="text-base" />)
          )}
        </span>
        <span className="text-[11px] font-medium whitespace-nowrap">
          Minha conta
        </span>
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Minha conta"
          className="absolute right-0 top-full mt-2 w-52 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-lg py-1.5 z-50 origin-top-right transition-[opacity,transform] duration-150 ease-out starting:opacity-0 starting:scale-95 motion-reduce:transition-none motion-reduce:starting:scale-100"
        >
          {name && (
            <div className="px-4 py-2 text-sm font-medium text-[var(--color-text-primary)] truncate border-b border-[var(--color-border)] mb-1">
              {name}
            </div>
          )}
          <Link
            href="/perfil"
            role="menuitem"
            onClick={() => setOpen(false)}
            className="flex items-center gap-2 px-4 py-2 text-sm text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
          >
            <Icon name="user-circle" className="text-base" />
            Ver perfil
          </Link>
          <form action={logout}>
            <button
              type="submit"
              role="menuitem"
              className="flex items-center gap-2 w-full px-4 py-2 text-sm text-left text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
            >
              <Icon name="logout" className="text-base" />
              Sair
            </button>
          </form>
        </div>
      )}
    </div>
  )
}
