'use client'

import { useActionState, useEffect, useState } from 'react'
import { useFormStatus } from 'react-dom'
import { toast } from 'react-toastify'
import { updateProfile } from '../actions'
import { AvatarUpload } from './avatar-upload'
import type { ProfileFormState } from '@/domain/auth/types'
import { SelectField } from '@/components/ui/select-field'
import { maskCpf, maskDate, maskPhone } from '@/lib/masks'
import {
  GENDER_LABELS,
  GENDERS,
  type PersonalData,
} from '@/types/personal-data'

const INITIAL_STATE: ProfileFormState = {}

const inputCls =
  'w-full px-4 py-3 bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)] focus:outline-none focus:ring-2 focus:ring-[var(--color-brand)] focus:border-transparent aria-[invalid=true]:border-red-500 aria-[invalid=true]:ring-red-500 transition disabled:opacity-60 disabled:cursor-not-allowed'

function toBrDate(isoDate: string): string {
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  const day = String(date.getUTCDate()).padStart(2, '0')
  const month = String(date.getUTCMonth() + 1).padStart(2, '0')
  const year = date.getUTCFullYear()
  return `${day}/${month}/${year}`
}

function SubmitButton() {
  const { pending } = useFormStatus()
  return (
    <button
      type="submit"
      disabled={pending}
      className="mt-2 py-3.5 px-6 bg-[var(--color-brand)] hover:bg-yellow-400 text-[var(--color-brand-dark)] text-sm font-bold rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed self-start"
    >
      {pending ? 'Salvando...' : 'Salvar alterações'}
    </button>
  )
}

type Props = {
  personalData: PersonalData | null
  name: string | null
  avatarUrl: string | null
}

export function ProfileForm({ personalData, name, avatarUrl }: Props) {
  const [state, formAction] = useActionState(updateProfile, INITIAL_STATE)

  const isCreating = !personalData
  const [cpf, setCpf] = useState(personalData?.cpf ?? '')
  const [birthDate, setBirthDate] = useState(
    personalData ? toBrDate(personalData.birthDate) : ''
  )
  const [phone, setPhone] = useState(personalData?.phone ?? '')

  useEffect(() => {
    if (state.success) {
      toast.success(state.message ?? 'Dados atualizados com sucesso.')
    } else if (state.message) {
      toast.error(state.message)
    } else if (state.errors && Object.keys(state.errors).length > 0) {
      toast.error('Verifique os campos destacados e tente novamente.')
    }
  }, [state])

  return (
    <div className="flex flex-col gap-4">
      <AvatarUpload initialAvatarUrl={avatarUrl} name={name} />

      <form action={formAction} noValidate className="flex flex-col gap-4">
        <input type="hidden" name="isCreating" value={String(isCreating)} />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="cpf"
              className="text-sm text-[var(--color-text-secondary)]"
            >
              CPF
            </label>
            <input
              id="cpf"
              name="cpf"
              type="text"
              inputMode="numeric"
              placeholder="000.000.000-00"
              autoComplete="off"
              value={cpf}
              disabled={!isCreating}
              onChange={(e) => setCpf(maskCpf(e.target.value))}
              aria-describedby={state.errors?.cpf ? 'cpf-error' : undefined}
              aria-invalid={!!state.errors?.cpf}
              className={inputCls}
            />
            {!isCreating && (
              <p className="text-xs text-[var(--color-text-secondary)]">
                O CPF não pode ser alterado.
              </p>
            )}
            {state.errors?.cpf && (
              <p
                id="cpf-error"
                role="alert"
                className="text-xs text-[var(--color-danger-text)]"
              >
                {state.errors.cpf[0]}
              </p>
            )}
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="birthDate"
              className="text-sm text-[var(--color-text-secondary)]"
            >
              Data de nascimento
            </label>
            <input
              id="birthDate"
              name="birthDate"
              type="text"
              inputMode="numeric"
              placeholder="DD/MM/AAAA"
              autoComplete="bday"
              value={birthDate}
              onChange={(e) => setBirthDate(maskDate(e.target.value))}
              aria-describedby={
                state.errors?.birthDate ? 'birthDate-error' : undefined
              }
              aria-invalid={!!state.errors?.birthDate}
              className={inputCls}
            />
            {state.errors?.birthDate && (
              <p
                id="birthDate-error"
                role="alert"
                className="text-xs text-[var(--color-danger-text)]"
              >
                {state.errors.birthDate[0]}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="phone"
            className="text-sm text-[var(--color-text-secondary)]"
          >
            Telefone celular
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            placeholder="(11) 99999-9999"
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(maskPhone(e.target.value))}
            aria-describedby={state.errors?.phone ? 'phone-error' : undefined}
            aria-invalid={!!state.errors?.phone}
            className={inputCls}
          />
          {state.errors?.phone && (
            <p
              id="phone-error"
              role="alert"
              className="text-xs text-[var(--color-danger-text)]"
            >
              {state.errors.phone[0]}
            </p>
          )}
        </div>

        <SelectField
          id="gender"
          name="gender"
          label="Gênero"
          defaultValue={personalData?.gender ?? ''}
          error={state.errors?.gender?.[0]}
        >
          <option value="" disabled>
            Selecione
          </option>
          {GENDERS.map((gender) => (
            <option key={gender} value={gender}>
              {GENDER_LABELS[gender]}
            </option>
          ))}
        </SelectField>

        <SubmitButton />
      </form>
    </div>
  )
}
