import type { CreateOrderItemReviewPayload, OrderItemReview } from '@/types/order'
import { authenticatedFetch } from './cart.service'

export async function createOrderItemReview(
  itemId: string,
  payload: CreateOrderItemReviewPayload,
  token: string
): Promise<OrderItemReview> {
  return authenticatedFetch<OrderItemReview>(
    `/orders/items/${itemId}/reviews`,
    token,
    {
      method: 'POST',
      body: JSON.stringify(payload),
    }
  )
}
