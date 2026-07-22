'use client'

import { useState } from 'react'
import { SellerRegisterForm } from './seller-register-form'
import { SellerLoginForm } from './seller-login-form'

type Tab = 'register' | 'login'

export function SellerAuthTabs() {
  const [tab, setTab] = useState<Tab>('register')

  return (
    <div className="flex flex-col gap-6">
      <div
        role="tablist"
        aria-label="Acesso de fornecedor"
        className="grid grid-cols-2 gap-1 p-1 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'register'}
          onClick={() => setTab('register')}
          className={`py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'register'
              ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          Criar conta
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'login'}
          onClick={() => setTab('login')}
          className={`py-2.5 rounded-lg text-sm font-semibold transition-colors ${
            tab === 'login'
              ? 'bg-[var(--color-bg-primary)] text-[var(--color-text-primary)] shadow-sm'
              : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
          }`}
        >
          Entrar
        </button>
      </div>

      {tab === 'register' ? <SellerRegisterForm /> : <SellerLoginForm />}
    </div>
  )
}
