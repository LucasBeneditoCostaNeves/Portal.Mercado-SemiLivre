'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { receiveOrderItem } from '@/services/order-fulfillment.service'
import { createOrderItemReview } from '@/services/review.service'

export type ReceiveItemState = {
  error?: string
}

export async function confirmReceiptAction(
  itemId: string,
  _prevState: ReceiveItemState,
  _formData: FormData
): Promise<ReceiveItemState> {
  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await receiveOrderItem(itemId, token)
  } catch {
    return {
      error: 'Não foi possível confirmar o recebimento. Tente novamente.',
    }
  }

  revalidatePath('/pedidos')
  return {}
}

export type ReviewActionState = {
  error?: string
  success?: boolean
}

export async function submitReviewAction(
  itemId: string,
  _prevState: ReviewActionState,
  formData: FormData
): Promise<ReviewActionState> {
  const token = await getSession()
  if (!token) redirect('/login')

  const rating = Number(formData.get('rating'))
  const comment = formData.get('comment')?.toString().trim()

  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return { error: 'Selecione uma nota de 1 a 5 estrelas.' }
  }

  try {
    await createOrderItemReview(
      itemId,
      { rating, comment: comment || undefined },
      token
    )
  } catch {
    return {
      error: 'Não foi possível enviar a avaliação. Tente novamente.',
    }
  }

  revalidatePath('/pedidos')
  return { success: true }
}
