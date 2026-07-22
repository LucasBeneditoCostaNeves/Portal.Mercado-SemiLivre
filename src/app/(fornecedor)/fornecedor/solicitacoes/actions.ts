'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { getSession } from '@/lib/session'
import { answerQuestion } from '@/services/product-question.service'

export type AnswerFormState = {
  error?: string
}

export async function answerQuestionAction(
  questionId: string,
  _prevState: AnswerFormState,
  formData: FormData
): Promise<AnswerFormState> {
  const answer = formData.get('answer')?.toString().trim() ?? ''

  if (!answer) {
    return { error: 'Escreva uma resposta antes de enviar.' }
  }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await answerQuestion(questionId, answer, token)
  } catch {
    return { error: 'Erro ao enviar a resposta. Tente novamente.' }
  }

  revalidatePath('/fornecedor/solicitacoes')
  return {}
}
