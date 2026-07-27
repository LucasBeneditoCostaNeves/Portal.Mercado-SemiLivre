import type {
  CustomerOrder,
  FulfillmentItem,
  SellerOrderGroup,
} from '@/types/order'
import { resolveMediaUrl } from '@/lib/media-url'
import { authenticatedFetch } from './cart.service'

export async function getSellerOrderItems(
  token: string
): Promise<SellerOrderGroup[]> {
  const groups = await authenticatedFetch<SellerOrderGroup[]>(
    '/orders/seller/items',
    token,
    { cache: 'no-store' }
  )

  return groups.map((group) => ({
    ...group,
    items: group.items.map((item) => ({
      ...item,
      imageUrl: resolveMediaUrl(item.imageUrl),
    })),
  }))
}

export async function getMyOrders(token: string): Promise<CustomerOrder[]> {
  const orders = await authenticatedFetch<CustomerOrder[]>(
    '/orders/mine',
    token,
    { cache: 'no-store' }
  )

  return orders.map((order) => ({
    ...order,
    items: order.items.map((item) => ({
      ...item,
      imageUrl: resolveMediaUrl(item.imageUrl),
    })),
  }))
}

export async function advanceOrderItem(
  itemId: string,
  token: string
): Promise<FulfillmentItem> {
  return authenticatedFetch<FulfillmentItem>(
    `/orders/items/${itemId}/advance`,
    token,
    { method: 'PATCH' }
  )
}

export async function receiveOrderItem(
  itemId: string,
  token: string
): Promise<FulfillmentItem> {
  return authenticatedFetch<FulfillmentItem>(
    `/orders/items/${itemId}/receive`,
    token,
    { method: 'PATCH' }
  )
}
