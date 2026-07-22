export type ProductQuestion = {
  id: string
  product_id: string
  buyer_user_id: string
  question: string
  answer: string | null
  answeredAt: string | null
  createdAt: string
  updatedAt: string
}

export type SellerProductQuestion = ProductQuestion & {
  product: {
    id: string
    title: string
    thumbnail: string
  }
}
