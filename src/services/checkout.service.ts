import type {
  CheckoutSession,
  CreateCheckoutSessionPayload,
  Order,
} from '@/types/order'
import { resolveMediaUrl } from '@/lib/media-url'
import { authenticatedFetch } from './cart.service'

export async function createCheckoutSession(
  token: string,
  payload: CreateCheckoutSessionPayload
): Promise<CheckoutSession> {
  return authenticatedFetch<CheckoutSession>('/orders/checkout-session', token, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function getOrderBySessionId(
  token: string,
  sessionId: string
): Promise<Order> {
  const order = await authenticatedFetch<Order>(
    `/orders/by-session/${sessionId}`,
    token,
    { cache: 'no-store' }
  )
  return {
    ...order,
    items: order.items.map((item) => ({
      ...item,
      imageUrl: resolveMediaUrl(item.imageUrl),
    })),
  }
}
