import { authenticatedFetch } from './cart.service'
import type {
  Brand,
  CreateProductData,
  CreateProductVariationData,
  ProductCategory,
  ProductVariationImage,
  SellerProduct,
  SellerProductVariation,
  UpdateProductData,
  UpdateProductVariationData,
} from '@/types/product-management'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json()
    if (typeof body?.message === 'string') return body.message
  } catch {
    // resposta sem JSON
  }
  return res.statusText
}

export function listSellerProducts(token: string): Promise<SellerProduct[]> {
  return authenticatedFetch<SellerProduct[]>('/product', token, {
    cache: 'no-store',
  })
}

export function createProduct(
  data: CreateProductData,
  token: string
): Promise<SellerProduct> {
  return authenticatedFetch<SellerProduct>('/product', token, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export function updateProduct(
  id: string,
  data: UpdateProductData,
  token: string
): Promise<{ message: string }> {
  return authenticatedFetch<{ message: string }>(`/product/${id}`, token, {
    method: 'PATCH',
    body: JSON.stringify(data),
  })
}

export function deleteProduct(id: string, token: string): Promise<void> {
  return authenticatedFetch<void>(`/product/${id}`, token, {
    method: 'DELETE',
  })
}

export async function uploadProductThumbnail(
  id: string,
  file: File,
  token: string
): Promise<{ thumbnail: string }> {
  const formData = new FormData()
  formData.append('thumbnail', file)

  const res = await fetch(`${BASE_URL}/product/${id}/thumbnail`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })

  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await parseErrorMessage(res)}`)
  }

  return res.json() as Promise<{ thumbnail: string }>
}

export function createProductVariation(
  data: CreateProductVariationData,
  token: string
): Promise<SellerProductVariation> {
  return authenticatedFetch<SellerProductVariation>(
    '/productVariation',
    token,
    {
      method: 'POST',
      body: JSON.stringify(data),
    }
  )
}

export function updateProductVariation(
  id: string,
  data: UpdateProductVariationData,
  token: string
): Promise<{ message: string }> {
  return authenticatedFetch<{ message: string }>(
    `/productVariation/${id}`,
    token,
    {
      method: 'PATCH',
      body: JSON.stringify(data),
    }
  )
}

export async function uploadVariationImages(
  variationId: string,
  files: File[],
  token: string
): Promise<ProductVariationImage[]> {
  const formData = new FormData()
  files.forEach((file) => formData.append('images', file))

  const res = await fetch(
    `${BASE_URL}/productVariation/${variationId}/images`,
    {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}` },
      body: formData,
    }
  )

  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await parseErrorMessage(res)}`)
  }

  return res.json() as Promise<ProductVariationImage[]>
}

export function removeVariationImage(
  imageId: string,
  token: string
): Promise<void> {
  return authenticatedFetch<void>(
    `/productVariation/images/${imageId}`,
    token,
    { method: 'DELETE' }
  )
}

export function listBrands(token: string): Promise<Brand[]> {
  return authenticatedFetch<Brand[]>('/brand', token, { cache: 'no-store' })
}

export function createBrand(name: string, token: string): Promise<Brand> {
  return authenticatedFetch<Brand>('/brand', token, {
    method: 'POST',
    body: JSON.stringify({ name }),
  })
}

export function listProductCategories(
  token: string
): Promise<ProductCategory[]> {
  return authenticatedFetch<ProductCategory[]>('/categoryProduct', token, {
    cache: 'no-store',
  })
}

export function listProductVariations(
  token: string
): Promise<SellerProductVariation[]> {
  return authenticatedFetch<SellerProductVariation[]>(
    '/productVariation',
    token,
    {
      cache: 'no-store',
    }
  )
}
