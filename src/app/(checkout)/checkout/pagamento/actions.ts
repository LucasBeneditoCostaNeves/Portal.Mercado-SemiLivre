'use server'

import { getSession } from '@/lib/session'
import { createCheckoutSession } from '@/services/checkout.service'
import type { CreateCheckoutSessionPayload } from '@/types/order'

type Result = { success: true; url: string } | { success: false; error: string }

export async function startCheckoutAction(
  payload: CreateCheckoutSessionPayload
): Promise<Result> {
  const token = await getSession()
  if (!token) return { success: false, error: 'Não autenticado' }

  try {
    const session = await createCheckoutSession(token, payload)
    return { success: true, url: session.url }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Erro ao iniciar o pagamento',
    }
  }
}
