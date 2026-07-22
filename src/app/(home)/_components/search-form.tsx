'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Search, Clock } from 'lucide-react'
import type { UserSearchHistoryItem } from '@/types/history'

type Props = {
  searchHistory?: UserSearchHistoryItem[]
}

export function SearchForm({ searchHistory = [] }: Props) {
  const searchParams = useSearchParams()
  const router = useRouter()
  const q = searchParams.get('q') ?? ''

  const [inputValue, setInputValue] = useState(q)
  const [open, setOpen] = useState(false)
  const [tooShort, setTooShort] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  const hasHistory = searchHistory.length > 0

  useEffect(() => {
    setInputValue(q)
  }, [q])

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  function handleFocus() {
    if (hasHistory) setOpen(true)
  }

  function handleSelect(term: string) {
    setInputValue(term)
    setOpen(false)
    router.push(`/buscar?q=${encodeURIComponent(term)}`)
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const term = inputValue.trim()
    if (term.length < 2) {
      setTooShort(true)
      return
    }
    setTooShort(false)
    setOpen(false)
    router.push(`/buscar?q=${encodeURIComponent(term)}`)
  }

  function handleChange(value: string) {
    setInputValue(value)
    if (tooShort && value.trim().length >= 2) setTooShort(false)
  }

  const visibleHistory = searchHistory.slice(0, 5)

  return (
    <div ref={containerRef} className="relative w-full">
      <form
        onSubmit={handleSubmit}
        role="search"
        aria-label="Buscar produtos"
        className="flex items-center bg-white rounded-xl overflow-hidden shadow-sm ring-1 ring-yellow-300 focus-within:ring-2 focus-within:ring-yellow-400 transition-shadow"
      >
        <input
          type="text"
          name="q"
          required
          value={inputValue}
          onChange={(e) => handleChange(e.target.value)}
          onFocus={handleFocus}
          placeholder="Buscar produtos, marcas e muito mais…"
          className="flex-1 h-10 px-4 text-sm text-zinc-700 outline-none bg-transparent placeholder:text-zinc-400"
          autoComplete="off"
          aria-invalid={tooShort}
          aria-describedby={tooShort ? 'search-too-short' : undefined}
        />
        <button
          type="submit"
          className="h-10 px-4 bg-[var(--color-brand)] border-l border-yellow-300 text-[var(--color-brand-dark)] hover:bg-yellow-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-dark)]"
          aria-label="Buscar"
        >
          <Search size={17} aria-hidden="true" />
        </button>
      </form>

      {tooShort && (
        <p
          id="search-too-short"
          role="alert"
          className="absolute top-full left-0 mt-1 px-3 py-1.5 text-xs text-[var(--color-brand-dark)] bg-white rounded-lg shadow-sm z-50"
        >
          Digite pelo menos 2 caracteres para buscar
        </p>
      )}

      {open && hasHistory && (
        <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-zinc-200 rounded-lg shadow-lg z-50 overflow-hidden">
          <p className="text-[10px] font-medium text-zinc-400 uppercase tracking-wide px-3 pt-2.5 pb-1">
            Buscas recentes
          </p>
          <ul role="listbox">
            {visibleHistory.map((item) => (
              <li key={item.term}>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault()
                    handleSelect(item.term)
                  }}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-zinc-700 hover:bg-zinc-50 text-left focus-visible:outline-none focus-visible:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--color-brand-dark)]"
                >
                  <Clock
                    size={12}
                    className="text-zinc-400 shrink-0"
                    aria-hidden="true"
                  />
                  {item.term}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
