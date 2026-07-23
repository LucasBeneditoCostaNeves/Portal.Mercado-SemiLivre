export type SellerSalesPeriod = '7d' | '30d' | '90d'

export type SellerTopProduct = {
  productId: string
  title: string
  thumbnail: string
  quantitySold: number
  revenue: number
}

export type SellerSalesSummary = {
  period: SellerSalesPeriod
  totalRevenue: number
  orderCount: number
  itemsSold: number
  averageTicket: number
  topProducts: SellerTopProduct[]
}
