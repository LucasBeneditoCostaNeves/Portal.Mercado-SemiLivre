import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export function SellerShell({ children }: { children: ReactNode }) {
  return (
    <main className="max-w-5xl mx-auto w-full px-4 sm:px-6 py-8 flex flex-col gap-6">
      {children}
    </main>
  )
}

type PageHeaderProps = {
  title: string
  description?: string
  icon?: ReactNode
  actions?: ReactNode
  backHref?: string
}

export function PageHeader({
  title,
  description,
  icon,
  actions,
  backHref,
}: PageHeaderProps) {
  return (
    <div className="flex items-start justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        {backHref && (
          <Link
            href={backHref}
            aria-label="Voltar"
            className="text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors shrink-0"
          >
            <ArrowLeft size={18} aria-hidden="true" />
          </Link>
        )}
        {icon && (
          <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-[var(--color-brand)] shrink-0">
            {icon}
          </span>
        )}
        <div className="min-w-0">
          <h1 className="text-xl font-bold text-[var(--color-text-primary)] leading-tight truncate">
            {title}
          </h1>
          {description && (
            <p className="text-xs text-[var(--color-text-secondary)] mt-0.5">
              {description}
            </p>
          )}
        </div>
      </div>
      {actions && (
        <div className="flex items-center gap-2 shrink-0">{actions}</div>
      )}
    </div>
  )
}
