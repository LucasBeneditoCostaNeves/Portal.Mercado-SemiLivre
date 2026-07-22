'use server'

import { getSession } from '@/lib/session'
import { getOrderBySessionId } from '@/services/checkout.service'
import type { Order } from '@/types/order'

type Result = { success: true; order: Order } | { success: false; error: string }

export async function getOrderStatusAction(sessionId: string): Promise<Result> {
  const token = await getSession()
  if (!token) return { success: false, error: 'Não autenticado' }

  try {
    const order = await getOrderBySessionId(token, sessionId)
    return { success: true, order }
  } catch (err) {
    return {
      success: false,
      error: err instanceof Error ? err.message : 'Pedido não encontrado',
    }
  }
}
