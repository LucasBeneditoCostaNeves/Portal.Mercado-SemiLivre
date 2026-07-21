import type { ShippingOption, ShippingQuoteItem } from '@/types/shipping'
import { authenticatedFetch } from './cart.service'

export async function quoteShipping(
  token: string,
  destinationCep: string,
  items: ShippingQuoteItem[]
): Promise<ShippingOption[]> {
  return authenticatedFetch<ShippingOption[]>('/shipping/quote', token, {
    method: 'POST',
    cache: 'no-store',
    body: JSON.stringify({
      destinationCep: destinationCep.replace(/\D/g, ''),
      items,
    }),
  })
}
