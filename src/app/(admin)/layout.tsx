import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { decodeJwt } from '@/lib/jwt'

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const token = await getSession()

  if (!token) {
    redirect('/login')
  }

  const payload = decodeJwt(token)

  if (payload?.profileId !== process.env.ADMIN_PROFILE_ID) {
    redirect('/')
  }

  return <>{children}</>
}
