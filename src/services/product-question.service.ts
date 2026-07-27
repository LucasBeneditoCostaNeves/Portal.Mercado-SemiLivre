import { authenticatedFetch } from './cart.service'
import type { ProductQuestion, SellerProductQuestion } from '@/types/product-question'

const BASE_URL = process.env.NEXT_PUBLIC_API_URL

export function listAnsweredQuestions(
  productId: string
): Promise<ProductQuestion[]> {
  return fetch(`${BASE_URL}/product/${productId}/questions`, {
    next: { revalidate: 60 },
  }).then((res) => {
    if (!res.ok) throw new Error(`API ${res.status}`)
    return res.json() as Promise<ProductQuestion[]>
  })
}

export function listMyQuestions(
  productId: string,
  token: string
): Promise<ProductQuestion[]> {
  return authenticatedFetch<ProductQuestion[]>(
    `/product/${productId}/questions/mine`,
    token,
    { cache: 'no-store' }
  )
}

export function askQuestion(
  productId: string,
  question: string,
  token: string
): Promise<ProductQuestion> {
  return authenticatedFetch<ProductQuestion>(
    `/product/${productId}/questions`,
    token,
    { method: 'POST', body: JSON.stringify({ question }) }
  )
}

export function listSellerQuestions(
  status: 'pending' | 'answered' | undefined,
  token: string
): Promise<SellerProductQuestion[]> {
  const query = status ? `?status=${status}` : ''
  return authenticatedFetch<SellerProductQuestion[]>(
    `/fornecedor/questions${query}`,
    token,
    { cache: 'no-store' }
  )
}

export function answerQuestion(
  id: string,
  answer: string,
  token: string
): Promise<ProductQuestion> {
  return authenticatedFetch<ProductQuestion>(
    `/product-questions/${id}/answer`,
    token,
    { method: 'PATCH', body: JSON.stringify({ answer }) }
  )
}
