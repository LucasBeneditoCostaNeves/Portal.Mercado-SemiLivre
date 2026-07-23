import type {
  SellerSalesPeriod,
  SellerSalesSummary,
} from '@/types/seller-sales'
import { resolveMediaUrl } from '@/lib/media-url'
import { authenticatedFetch } from './cart.service'

export async function getSellerSalesSummary(
  token: string,
  period: SellerSalesPeriod
): Promise<SellerSalesSummary> {
  const summary = await authenticatedFetch<SellerSalesSummary>(
    `/orders/seller/summary?period=${period}`,
    token,
    { cache: 'no-store' }
  )

  return {
    ...summary,
    topProducts: summary.topProducts.map((product) => ({
      ...product,
      thumbnail: resolveMediaUrl(product.thumbnail),
    })),
  }
}
