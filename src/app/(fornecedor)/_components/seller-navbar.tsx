'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LogOut, Menu, Store, X } from 'lucide-react'
import { ThemeToggle } from '@/components/theme-toggle'
import { SELLER_NAV_LINKS } from './seller-nav-links'
import { logoutSeller } from './actions'

function isActive(pathname: string, href: string): boolean {
  if (href === '/fornecedor') return pathname === '/fornecedor'
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SellerNavbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 bg-[var(--color-surface-card)] border-b border-[var(--color-border)]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-14 gap-3">
          <Link
            href="/fornecedor"
            className="flex items-center gap-2 shrink-0"
            onClick={() => setOpen(false)}
          >
            <span className="flex items-center justify-center w-8 h-8 rounded-lg bg-[var(--color-brand)]">
              <Store
                size={16}
                className="text-[var(--color-brand-dark)]"
                aria-hidden="true"
              />
            </span>
            <span className="text-sm font-bold text-[var(--color-text-primary)] hidden sm:inline">
              Painel do fornecedor
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {SELLER_NAV_LINKS.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href)
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-[var(--color-brand)]/15 text-[var(--color-brand-dark)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]'
                  }`}
                >
                  <Icon size={16} aria-hidden="true" />
                  {label}
                </Link>
              )
            })}
          </nav>

          <div className="flex items-center gap-1">
            <Link
              href="/"
              className="hidden sm:inline-flex items-center px-3 py-2 text-xs font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
            >
              Ver loja
            </Link>
            <ThemeToggle />
            <form action={logoutSeller} className="hidden md:block">
              <button
                type="submit"
                className="press-feedback inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
              >
                <LogOut size={16} aria-hidden="true" />
                Sair
              </button>
            </form>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? 'Fechar menu' : 'Abrir menu'}
              aria-expanded={open}
              className="md:hidden inline-flex items-center justify-center w-9 h-9 rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
            >
              {open ? (
                <X size={20} aria-hidden="true" />
              ) : (
                <Menu size={20} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {open && (
          <nav className="md:hidden flex flex-col gap-1 pb-3">
            {SELLER_NAV_LINKS.map(({ href, label, icon: Icon }) => {
              const active = isActive(pathname, href)
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg transition-colors ${
                    active
                      ? 'bg-[var(--color-brand)]/15 text-[var(--color-brand-dark)]'
                      : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)]'
                  }`}
                >
                  <Icon size={18} aria-hidden="true" />
                  {label}
                </Link>
              )
            })}
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
            >
              <Store size={18} aria-hidden="true" />
              Ver loja
            </Link>
            <form action={logoutSeller}>
              <button
                type="submit"
                className="w-full press-feedback inline-flex items-center gap-2 px-3 py-2.5 text-sm font-medium rounded-lg text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] hover:bg-[var(--color-bg-secondary)] transition-colors"
              >
                <LogOut size={18} aria-hidden="true" />
                Sair
              </button>
            </form>
          </nav>
        )}
      </div>
    </header>
  )
}
