'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { askQuestion } from '@/services/product-question.service'

export type AskQuestionFormState = {
  error?: string
  success?: boolean
}

export async function askQuestionAction(
  productId: string,
  _prevState: AskQuestionFormState,
  formData: FormData
): Promise<AskQuestionFormState> {
  const question = formData.get('question')?.toString().trim() ?? ''

  if (question.length < 5) {
    return { error: 'Escreva uma pergunta com pelo menos 5 caracteres.' }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await askQuestion(productId, question, token)
  } catch {
    return { error: 'Erro ao enviar sua pergunta. Tente novamente.' }
  }

  revalidatePath(`/produto/${productId}`)
  return { success: true }
}
