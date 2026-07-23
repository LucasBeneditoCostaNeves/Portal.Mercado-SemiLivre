'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import {
  createBrand,
  createProduct,
  createProductVariation,
  deleteProduct,
  removeVariationImage,
  updateProduct,
  updateProductVariation,
  uploadProductThumbnail,
  uploadVariationImages,
} from '@/services/product-management.service'
import { PLACEHOLDER_THUMBNAIL } from './constants'

export type CreateProductFormState = {
  errors?: Record<string, string[]>
  message?: string
}

export type UploadActionState = {
  error?: string
  success?: boolean
}

function parseNumber(value: FormDataEntryValue | null): number {
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : NaN
}

export async function createProductAction(
  _prevState: CreateProductFormState,
  formData: FormData
): Promise<CreateProductFormState> {
  const title = formData.get('title')?.toString().trim() ?? ''
  const category_product_id =
    formData.get('category_product_id')?.toString() ?? ''
  let brand_id = formData.get('brand_id')?.toString() ?? ''
  const newBrandName = formData.get('newBrandName')?.toString().trim() ?? ''
  const warrantyInformation =
    formData.get('warrantyInformation')?.toString().trim() ?? ''

  const variationTitle = formData.get('variationTitle')?.toString().trim() ?? ''
  const variationDescription =
    formData.get('variationDescription')?.toString().trim() ?? ''
  const variationPrice = parseNumber(formData.get('variationPrice'))
  const variationQuantity = parseNumber(formData.get('variationQuantity'))
  const variationDiscount = formData.get('variationDiscount')
    ? parseNumber(formData.get('variationDiscount'))
    : 0

  const errors: Record<string, string[]> = {}
  if (!title) errors.title = ['Título é obrigatório.']
  if (!category_product_id)
    errors.category_product_id = ['Selecione uma categoria.']
  if (!brand_id && !newBrandName)
    errors.brand_id = [
      'Selecione uma marca existente ou informe o nome de uma nova.',
    ]
  if (!warrantyInformation)
    errors.warrantyInformation = ['Informe a garantia do produto.']
  if (!variationTitle || variationTitle.length < 5)
    errors.variationTitle = [
      'Título da variação deve ter ao menos 5 caracteres.',
    ]
  if (!variationDescription || variationDescription.length < 10)
    errors.variationDescription = [
      'Descrição da variação deve ter ao menos 10 caracteres.',
    ]
  if (!Number.isFinite(variationPrice) || variationPrice < 0)
    errors.variationPrice = ['Informe um preço válido.']
  if (!Number.isFinite(variationQuantity) || variationQuantity < 0)
    errors.variationQuantity = ['Informe um estoque válido.']

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  let productId: string
  try {
    if (!brand_id && newBrandName) {
      const brand = await createBrand(newBrandName, token)
      brand_id = brand.id
    }

    const product = await createProduct(
      {
        title,
        category_product_id,
        brand_id,
        warrantyInformation,
        thumbnail: PLACEHOLDER_THUMBNAIL,
        status: true,
      },
      token
    )
    productId = product.id

    await createProductVariation(
      {
        title: variationTitle,
        description: variationDescription,
        price: variationPrice,
        quantity: variationQuantity,
        discountPercentage: Number.isFinite(variationDiscount)
          ? variationDiscount
          : 0,
        status: true,
        product_id: productId,
      },
      token
    )
  } catch {
    return { message: 'Erro ao criar o produto. Tente novamente.' }
  }

  revalidatePath('/fornecedor/produtos')
  redirect(`/fornecedor/produtos/${productId}`)
}

export type UpdateProductFormState = {
  errors?: Record<string, string[]>
  message?: string
  success?: boolean
}

export async function updateProductAction(
  productId: string,
  _prevState: UpdateProductFormState,
  formData: FormData
): Promise<UpdateProductFormState> {
  const title = formData.get('title')?.toString().trim() ?? ''

  if (!title) {
    return { errors: { title: ['Título é obrigatório.'] } }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await updateProduct(productId, { title }, token)
  } catch {
    return { message: 'Erro ao atualizar o produto. Tente novamente.' }
  }

  revalidatePath(`/fornecedor/produtos/${productId}`)
  revalidatePath('/fornecedor/produtos')
  return { success: true, message: 'Produto atualizado com sucesso.' }
}

export type UpdateVariationFormState = {
  errors?: Record<string, string[]>
  message?: string
  success?: boolean
}

export async function updateVariationAction(
  variationId: string,
  productId: string,
  _prevState: UpdateVariationFormState,
  formData: FormData
): Promise<UpdateVariationFormState> {
  const title = formData.get('title')?.toString().trim() ?? ''
  const description = formData.get('description')?.toString().trim() ?? ''
  const price = parseNumber(formData.get('price'))
  const quantity = parseNumber(formData.get('quantity'))
  const discountPercentage = formData.get('discountPercentage')
    ? parseNumber(formData.get('discountPercentage'))
    : 0

  const errors: Record<string, string[]> = {}
  if (!title || title.length < 5)
    errors.title = ['Título deve ter ao menos 5 caracteres.']
  if (!description || description.length < 10)
    errors.description = ['Descrição deve ter ao menos 10 caracteres.']
  if (!Number.isFinite(price) || price < 0)
    errors.price = ['Informe um preço válido.']
  if (!Number.isFinite(quantity) || quantity < 0)
    errors.quantity = ['Informe um estoque válido.']

  if (Object.keys(errors).length > 0) return { errors }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await updateProductVariation(
      variationId,
      {
        title,
        description,
        price,
        quantity,
        discountPercentage: Number.isFinite(discountPercentage)
          ? discountPercentage
          : 0,
      },
      token
    )
  } catch {
    return { message: 'Erro ao atualizar a variação. Tente novamente.' }
  }

  revalidatePath(`/fornecedor/produtos/${productId}`)
  return { success: true, message: 'Variação atualizada com sucesso.' }
}

export async function toggleProductStatusAction(
  id: string,
  currentStatus: boolean
) {
  const token = await getSession()
  if (!token) redirect('/login')

  await updateProduct(id, { status: !currentStatus }, token)
  revalidatePath('/fornecedor/produtos')
}

export async function deleteProductAction(id: string) {
  const token = await getSession()
  if (!token) redirect('/login')

  await deleteProduct(id, token)
  revalidatePath('/fornecedor/produtos')
}

export async function uploadThumbnailAction(
  productId: string,
  _prevState: UploadActionState,
  formData: FormData
): Promise<UploadActionState> {
  const file = formData.get('thumbnail')
  if (!(file instanceof File) || file.size === 0) {
    return { error: 'Selecione uma imagem para enviar.' }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await uploadProductThumbnail(productId, file, token)
  } catch {
    return { error: 'Erro ao enviar a imagem. Tente novamente.' }
  }

  revalidatePath(`/fornecedor/produtos/${productId}`)
  revalidatePath('/fornecedor/produtos')
  return { success: true }
}

export type AddVariationFormState = {
  errors?: Record<string, string[]>
  message?: string
}

export async function addVariationAction(
  productId: string,
  _prevState: AddVariationFormState,
  formData: FormData
): Promise<AddVariationFormState> {
  const title = formData.get('title')?.toString().trim() ?? ''
  const description = formData.get('description')?.toString().trim() ?? ''
  const price = parseNumber(formData.get('price'))
  const quantity = parseNumber(formData.get('quantity'))
  const discountPercentage = formData.get('discountPercentage')
    ? parseNumber(formData.get('discountPercentage'))
    : 0

  const errors: Record<string, string[]> = {}
  if (!title || title.length < 5)
    errors.title = ['Título deve ter ao menos 5 caracteres.']
  if (!description || description.length < 10)
    errors.description = ['Descrição deve ter ao menos 10 caracteres.']
  if (!Number.isFinite(price) || price < 0)
    errors.price = ['Informe um preço válido.']
  if (!Number.isFinite(quantity) || quantity < 0)
    errors.quantity = ['Informe um estoque válido.']

  if (Object.keys(errors).length > 0) return { errors }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await createProductVariation(
      {
        title,
        description,
        price,
        quantity,
        discountPercentage: Number.isFinite(discountPercentage)
          ? discountPercentage
          : 0,
        status: true,
        product_id: productId,
      },
      token
    )
  } catch {
    return { message: 'Erro ao adicionar variação. Tente novamente.' }
  }

  revalidatePath(`/fornecedor/produtos/${productId}`)
  return { message: 'Variação adicionada com sucesso.' }
}

export async function uploadVariationImagesAction(
  variationId: string,
  productId: string,
  _prevState: UploadActionState,
  formData: FormData
): Promise<UploadActionState> {
  const files = formData
    .getAll('images')
    .filter((f): f is File => f instanceof File && f.size > 0)
  if (files.length === 0) {
    return { error: 'Selecione ao menos uma imagem para enviar.' }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await uploadVariationImages(variationId, files, token)
  } catch {
    return { error: 'Erro ao enviar as imagens. Tente novamente.' }
  }

  revalidatePath(`/fornecedor/produtos/${productId}`)
  return { success: true }
}

export async function removeVariationImageAction(
  imageId: string,
  productId: string
) {
  const token = await getSession()
  if (!token) redirect('/login')

  await removeVariationImage(imageId, token)
  revalidatePath(`/fornecedor/produtos/${productId}`)
}
