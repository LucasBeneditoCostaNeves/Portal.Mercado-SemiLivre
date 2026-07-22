export type ShippingOption = {
  carrier: string
  service: string
  deliveryDays: number
  price: number
}

export type ShippingQuoteItem = {
  productVariationId: string
  quantity: number
}
