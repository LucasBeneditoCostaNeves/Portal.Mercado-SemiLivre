'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { advanceOrderItem } from '@/services/order-fulfillment.service'

export type AdvanceItemState = {
  error?: string
}

export async function advanceOrderItemAction(
  itemId: string,
  _prevState: AdvanceItemState,
  _formData: FormData
): Promise<AdvanceItemState> {
  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await advanceOrderItem(itemId, token)
  } catch {
    return { error: 'Não foi possível atualizar o status. Tente novamente.' }
  }

  revalidatePath('/fornecedor/pedidos')
  return {}
}
