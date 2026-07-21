import type { Metadata } from 'next'
import { redirect } from 'next/navigation'
import { decodeJwt } from '@/lib/jwt'
import { getSession } from '@/lib/session'
import { getPersonalData } from '@/services/personal-data.service'
import { getCurrentUser } from '@/services/user.service'
import Navbar from '../_components/navbar'
import { ProfileForm } from './_components/profile-form'

export const metadata: Metadata = {
  title: 'Meu perfil',
  description: 'Visualize e atualize seus dados pessoais no Mercado Semilivre.',
}

export default async function PerfilPage() {
  const token = await getSession()
  if (!token) redirect('/login')

  const payload = decodeJwt(token)
  const name = typeof payload?.name === 'string' ? payload.name : null
  const email = typeof payload?.email === 'string' ? payload.email : null

  const personalData = await getPersonalData(token)
  const currentUser = await getCurrentUser(token).catch(() => null)

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-[var(--color-bg-secondary)]">
        <main className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
          <h1 className="text-2xl font-bold text-[var(--color-text-primary)] mb-1">
            Meu perfil
          </h1>
          <p className="text-sm text-[var(--color-text-secondary)] mb-6">
            Visualize e atualize seus dados pessoais.
          </p>

          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-5 mb-4">
            <h2 className="text-base font-semibold text-[var(--color-text-primary)] mb-3">
              Conta
            </h2>
            <dl className="flex flex-col gap-2 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--color-text-secondary)] shrink-0">
                  Nome
                </dt>
                <dd className="text-[var(--color-text-primary)] font-medium truncate min-w-0">
                  {name ?? '—'}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[var(--color-text-secondary)] shrink-0">
                  E-mail
                </dt>
                <dd className="text-[var(--color-text-primary)] font-medium truncate min-w-0">
                  {email ?? '—'}
                </dd>
              </div>
            </dl>
          </div>

          <div className="bg-[var(--color-bg-secondary)] border border-[var(--color-border)] rounded-xl p-5">
            <h2 className="text-base font-semibold text-[var(--color-text-primary)] mb-4">
              Dados pessoais
            </h2>
            <ProfileForm
              personalData={personalData}
              name={name}
              avatarUrl={currentUser?.avatarUrl ?? null}
            />
          </div>
        </main>
      </div>
    </>
  )
}
