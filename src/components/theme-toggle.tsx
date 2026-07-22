'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from './theme-provider'

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isDark}
      onClick={toggleTheme}
      aria-label={isDark ? 'Ativar modo claro' : 'Ativar modo escuro'}
      className={`flex items-center gap-1.5 hover:opacity-80 transition-opacity rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[var(--color-brand-dark)] ${className ?? ''}`}
    >
      <div
        className={`w-9 h-5 rounded-full relative overflow-hidden transition-colors duration-200 ${isDark ? 'bg-[var(--color-brand-dark)]' : 'bg-[var(--color-brand)]'}`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-4 h-4 rounded-full shadow transition-all duration-200 flex items-center justify-center ${
            isDark
              ? 'translate-x-0 bg-[var(--color-brand)]'
              : 'translate-x-4 bg-[var(--color-brand-dark)]'
          }`}
        >
          {isDark ? (
            <Moon
              size={8}
              fill="currentColor"
              className="text-[var(--color-brand-dark)]"
              aria-hidden="true"
            />
          ) : (
            <Sun
              size={8}
              strokeWidth={2.5}
              className="text-[var(--color-brand)]"
              aria-hidden="true"
            />
          )}
        </span>
      </div>
    </button>
  )
}
