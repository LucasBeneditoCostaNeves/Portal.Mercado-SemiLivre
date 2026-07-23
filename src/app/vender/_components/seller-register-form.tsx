'use client'

import { useActionState } from 'react'
import { registerAsSeller } from '@/app/vender/actions'
import type { RegisterFormState } from '@/domain/auth/types'
import { FormField } from '@/components/ui/form-field'
import { PasswordField } from '@/app/login/_components/password-field'

const INITIAL_STATE: RegisterFormState = {}

export function SellerRegisterForm() {
  const [state, formAction] = useActionState(registerAsSeller, INITIAL_STATE)

  if (state.success) {
    return (
      <div className="flex flex-col items-center gap-2 text-center py-6">
        <p className="text-[var(--color-text-primary)] font-semibold">
          {state.message}
        </p>
        <p className="text-sm text-[var(--color-text-secondary)]">
          Use a aba &quot;Entrar&quot; acima com o e-mail e senha que você
          acabou de cadastrar.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} noValidate className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <FormField
          id="firstName"
          name="firstName"
          label="Nome"
          placeholder="Seu nome"
          autoComplete="given-name"
          error={state.errors?.firstName?.[0]}
        />
        <FormField
          id="lastName"
          name="lastName"
          label="Sobrenome"
          placeholder="Seu sobrenome"
          autoComplete="family-name"
          error={state.errors?.lastName?.[0]}
        />
      </div>

      <FormField
        id="seller-email"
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
        placeholder="Crie uma senha"
        autoComplete="new-password"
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
        className="press-feedback w-full py-3.5 bg-[var(--color-brand-dark)] hover:opacity-90 active:opacity-80 text-[var(--color-brand)] text-sm font-bold rounded-xl transition-opacity"
      >
        Criar conta de fornecedor
      </button>
    </form>
  )
}
