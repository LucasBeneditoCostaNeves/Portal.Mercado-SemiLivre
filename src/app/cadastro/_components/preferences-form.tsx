'use client'

import { useActionState, useEffect, useState } from 'react'
import { MonitorSmartphone, Shirt, Sofa, Dumbbell } from 'lucide-react'
import { savePreferences } from '../actions'
import type { PreferencesFormState } from '@/domain/auth/types'

type PreferencesFormProps = {
  onSuccess: () => void
}

type Category = {
  id: string
  label: string
  subtitle: string
  icon: React.ReactNode
}

const CATEGORIES: Category[] = [
  {
    id: 'eletronicos',
    label: 'Eletrônicos',
    subtitle: 'Smartphones, TVs e mais',
    icon: <MonitorSmartphone size={28} strokeWidth={1.8} />,
  },
  {
    id: 'moda',
    label: 'Moda',
    subtitle: 'Roupas, calçados e acessórios',
    icon: <Shirt size={28} strokeWidth={1.8} />,
  },
  {
    id: 'casa-decoracao',
    label: 'Casa e decoração',
    subtitle: 'Móveis, utensílios e objetos',
    icon: <Sofa size={28} strokeWidth={1.8} />,
  },
  {
    id: 'esportes',
    label: 'Esportes',
    subtitle: 'Equipamentos e vestuário',
    icon: <Dumbbell size={28} strokeWidth={1.8} />,
  },
]

const INITIAL_STATE: PreferencesFormState = {}

export function PreferencesForm({ onSuccess }: PreferencesFormProps) {
  const [state, formAction, isPending] = useActionState(
    savePreferences,
    INITIAL_STATE
  )
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])

  useEffect(() => {
    if (state.success) {
      onSuccess()
    }
  }, [state.success, onSuccess])

  function toggleCategory(id: string) {
    setSelectedCategories((prev) =>
      prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id]
    )
  }

  return (
    <form action={formAction} className="space-y-6">
      {selectedCategories.map((id) => (
        <input key={id} type="hidden" name="categories" value={id} />
      ))}

      <div className="grid grid-cols-2 gap-3">
        {CATEGORIES.map((category) => {
          const isSelected = selectedCategories.includes(category.id)
          return (
            <button
              key={category.id}
              type="button"
              onClick={() => toggleCategory(category.id)}
              className={[
                'flex flex-col items-start gap-2 rounded-xl border p-4 text-left transition-colors',
                isSelected
                  ? 'border-[var(--color-brand)] bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)]'
                  : 'border-[var(--color-border)] bg-[var(--color-bg-secondary)] text-[var(--color-text-secondary)] hover:border-[var(--color-bg-elevated)]',
              ].join(' ')}
            >
              <span
                className={
                  isSelected
                    ? 'text-[var(--color-brand)]'
                    : 'text-[var(--color-text-secondary)]'
                }
              >
                {category.icon}
              </span>
              <span className="text-sm font-semibold leading-tight text-[var(--color-text-primary)]">
                {category.label}
              </span>
              <span className="text-xs text-[var(--color-text-secondary)] leading-tight">
                {category.subtitle}
              </span>
            </button>
          )
        })}
      </div>

      <div className="space-y-3">
        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-[var(--color-brand)] text-[var(--color-brand-dark)] font-bold py-3 rounded-xl hover:bg-yellow-300 transition-colors disabled:opacity-60"
        >
          {isPending ? 'Salvando…' : 'Concluir cadastro →'}
        </button>

        <button
          type="button"
          onClick={onSuccess}
          className="w-full text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors py-2"
        >
          Pular por enquanto
        </button>
      </div>
    </form>
  )
}
