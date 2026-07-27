import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

type Props = {
  title: string
  href?: string
  linkLabel?: string
}

export default function SectionHeader({
  title,
  href,
  linkLabel = 'Ver todos',
}: Props) {
  return (
    <div className="flex items-center justify-between mb-4">
      <h3 className="text-lg font-medium text-[var(--color-text-primary)] tracking-tight">
        {title}
      </h3>
      {href && (
        <Link
          href={href}
          className="text-xs text-[var(--color-brand-dark)] hover:underline flex items-center gap-1 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)]"
        >
          {linkLabel}
          <ArrowRight size={11} aria-hidden="true" />
        </Link>
      )}
    </div>
  )
}
