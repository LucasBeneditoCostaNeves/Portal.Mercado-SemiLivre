import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { decodeJwt } from '@/lib/jwt'
import { SellerNavbar } from './_components/seller-navbar'
import { SellerShell } from './_components/seller-shell'

export default async function FornecedorLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const token = await getSession()

  if (!token) {
    redirect('/login')
  }

  const payload = decodeJwt(token)

  if (payload?.profileId !== process.env.SELLER_PROFILE_ID) {
    redirect('/')
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-bg-primary)]">
      <SellerNavbar />
      <SellerShell>{children}</SellerShell>
    </div>
  )
}
