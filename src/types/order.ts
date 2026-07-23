export type OrderStatus = 'PENDING' | 'PAID' | 'FAILED' | 'CANCELLED'

export type FulfillmentStatus =
  'PENDING' | 'IN_PRODUCTION' | 'SHIPPED' | 'RECEIVED'

export type OrderItem = {
  id: string
  productVariationId: string
  title: string
  imageUrl: string
  quantity: number
  unitPrice: number
}

export type FulfillmentItem = OrderItem & {
  fulfillmentStatus: FulfillmentStatus
  inProductionAt: string | null
  shippedAt: string | null
  receivedAt: string | null
  reviewed: boolean
  reviewId: string | null
  reviewRating: number | null
}

export type CreateOrderItemReviewPayload = {
  rating: number
  comment?: string
}

export type OrderItemReview = {
  id: string
  rating: number
  comment: string | null
}

export type ShippingAddressSnapshot = {
  cep: string | null
  state: string | null
  city: string | null
  street: string | null
  number: string | null
  complement: string | null
}

export type SellerOrderGroup = {
  orderId: string
  createdAt: string
  buyerName: string
  shippingAddress: ShippingAddressSnapshot
  items: FulfillmentItem[]
}

export type CustomerOrder = {
  id: string
  status: OrderStatus
  shippingCarrier: string
  shippingService: string
  shippingPrice: number
  totalAmount: number
  createdAt: string
  items: FulfillmentItem[]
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
