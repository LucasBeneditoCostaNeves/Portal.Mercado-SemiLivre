import Link from 'next/link'
import { SearchX } from 'lucide-react'

type Props = {
  query: string
  hasActiveFilters: boolean
}

export default function EmptySearchState({ query, hasActiveFilters }: Props) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-20 text-center">
      <SearchX
        size={48}
        className="text-[var(--color-text-secondary)]"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-1">
        {hasActiveFilters ? (
          <>
            <p className="text-lg font-medium text-[var(--color-text-primary)]">
              Nenhum produto encontrado com esses filtros
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Remova algum filtro para ver mais resultados de &quot;{query}
              &quot;
            </p>
          </>
        ) : (
          <>
            <p className="text-lg font-medium text-[var(--color-text-primary)]">
              Nenhum produto encontrado para &quot;{query}&quot;
            </p>
            <p className="text-sm text-[var(--color-text-secondary)]">
              Verifique a ortografia ou tente outro termo
            </p>
          </>
        )}
      </div>
      {hasActiveFilters ? (
        <div className="flex items-center gap-3 mt-2">
          <Link
            href={`/buscar?q=${encodeURIComponent(query)}`}
            className="px-6 py-2.5 rounded-lg bg-[var(--color-brand)] text-zinc-900 text-sm font-medium hover:bg-yellow-400 transition-colors"
          >
            Limpar filtros
          </Link>
          <Link
            href="/"
            className="px-6 py-2.5 rounded-lg bg-[var(--color-bg-secondary)] border border-[var(--color-border)] text-[var(--color-text-primary)] text-sm font-medium hover:bg-[var(--color-bg-elevated)] transition-colors"
          >
            Voltar para a home
          </Link>
        </div>
      ) : (
        <Link
          href="/"
          className="mt-2 px-6 py-2.5 rounded-lg bg-[var(--color-brand)] text-zinc-900 text-sm font-medium hover:bg-yellow-400 transition-colors"
        >
          Voltar para a home
        </Link>
      )}
    </div>
  )
}
