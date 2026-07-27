'use server'

import { redirect } from 'next/navigation'
import { clearSession } from '@/lib/session'

export async function logoutSeller(): Promise<void> {
  await clearSession()
  redirect('/')
}
