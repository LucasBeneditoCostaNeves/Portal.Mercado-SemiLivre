export type OrderStatus = 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED'

export type OrderItem = {
  id: string
  productVariationId: string
  title: string
  imageUrl: string
  quantity: number
  unitPrice: number
}

export type Order = {
  id: string
  status: OrderStatus
  shippingCarrier: string
  shippingService: string
  shippingPrice: number
  totalAmount: number
  createdAt: string
  items: OrderItem[]
}

export type CreateCheckoutSessionPayload = {
  addressId: string
  cartItemIds: string[]
  shippingCarrier: string
  shippingService: string
  shippingPrice: number
  couponCode?: string
}

export type CheckoutSession = {
  id: string
  url: string
}
