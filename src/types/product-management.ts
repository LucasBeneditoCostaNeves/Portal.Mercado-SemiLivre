export type SellerProduct = {
  id: string
  title: string
  status: boolean
  category_product_id: string
  seller_user_id: string
  brand_id: string
  thumbnail: string
  warrantyInformation: string
  createdAt: string
  updatedAt: string
}

export type CreateProductData = {
  title: string
  category_product_id: string
  brand_id: string
  thumbnail: string
  warrantyInformation: string
  status: boolean
}

export type UpdateProductData = {
  title?: string
  status?: boolean
}

export type SellerProductVariation = {
  id: string
  title: string
  description: string
  price: number
  quantity: number
  discountPercentage: number
  status: boolean
  product_id: string
  images: ProductVariationImage[]
  createdAt: string
  updatedAt: string
}

export type CreateProductVariationData = {
  title: string
  description: string
  price: number
  quantity: number
  discountPercentage: number
  status: boolean
  product_id: string
}

export type UpdateProductVariationData = {
  title?: string
  description?: string
  price?: number
  quantity?: number
  discountPercentage?: number
  status?: boolean
}

export type ProductVariationImage = {
  id: string
  link: string
  product_variation_id: string
}

export type Brand = {
  id: string
  name: string
}

export type ProductCategory = {
  id: string
  name: string
  status: boolean
}
