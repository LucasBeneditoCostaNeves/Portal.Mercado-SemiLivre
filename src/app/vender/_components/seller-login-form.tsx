'use client'

import { useActionState } from 'react'
import { ArrowRight } from 'lucide-react'
import { loginAsSeller } from '@/app/vender/actions'
import type { LoginFormState } from '@/domain/auth/types'
import { FormField } from '@/components/ui/form-field'
import { PasswordField } from '@/app/login/_components/password-field'

const INITIAL_STATE: LoginFormState = {}

export function SellerLoginForm() {
  const [state, formAction] = useActionState(loginAsSeller, INITIAL_STATE)

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <FormField
        id="seller-login-email"
        name="email"
        label="E-mail"
        type="email"
        placeholder="loja@exemplo.com"
        autoComplete="email"
        error={state.errors?.email?.[0]}
      />

      <PasswordField
        name="password"
        label="Senha"
        placeholder="Sua senha"
        autoComplete="current-password"
        error={state.errors?.password?.[0]}
      />

      {state.message && !state.success && (
        <p
          role="alert"
          className="text-sm text-[var(--color-danger-text)] text-center"
        >
          {state.message}
        </p>
      )}

      <button
        type="submit"
        className="press-feedback w-full flex items-center justify-center gap-2 py-3.5 bg-[var(--color-brand-dark)] hover:opacity-90 active:opacity-80 text-[var(--color-brand)] text-sm font-bold rounded-xl transition-opacity"
      >
        Entrar no painel de fornecedor
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    </form>
  )
}
