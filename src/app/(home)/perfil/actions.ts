'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { isAdult, isValidCpf } from '@/domain/auth/validators'
import type { ProfileFormState } from '@/domain/auth/types'
import { validateAvatarFile } from '@/lib/avatar-file'
import { resolveMediaUrl } from '@/lib/media-url'
import { getSession } from '@/lib/session'
import { removeAvatar, uploadAvatar } from '@/services/avatar.service'
import {
  createPersonalData,
  updatePersonalData,
} from '@/services/personal-data.service'
import { GENDERS, type Gender } from '@/types/personal-data'

export type AvatarActionState = {
  avatarUrl?: string | null
  error?: string
}

function toIsoDate(brDate: string): string {
  const [day, month, year] = brDate.split('/')
  return `${year}-${month}-${day}`
}

export async function updateProfile(
  _prevState: ProfileFormState,
  formData: FormData
): Promise<ProfileFormState> {
  const cpf = formData.get('cpf')?.toString().trim() ?? ''
  const birthDate = formData.get('birthDate')?.toString().trim() ?? ''
  const phone = formData.get('phone')?.toString().trim() ?? ''
  const gender = formData.get('gender')?.toString().trim() ?? ''
  const isCreating = formData.get('isCreating') === 'true'

  const errors: ProfileFormState['errors'] = {}

  if (isCreating) {
    if (!cpf) {
      errors.cpf = ['CPF é obrigatório.']
    } else if (!isValidCpf(cpf)) {
      errors.cpf = ['CPF inválido.']
    }
  }

  if (!birthDate) {
    errors.birthDate = ['Data de nascimento é obrigatória.']
  } else if (!/^\d{2}\/\d{2}\/\d{4}$/.test(birthDate)) {
    errors.birthDate = ['Use o formato DD/MM/AAAA.']
  } else if (!isAdult(birthDate)) {
    errors.birthDate = ['Você deve ter pelo menos 18 anos.']
  }

  if (!phone) {
    errors.phone = ['Telefone é obrigatório.']
  } else if (!/^\(\d{2}\) \d{5}-\d{4}$/.test(phone)) {
    errors.phone = ['Digite um telefone válido. Ex: (11) 99999-9999']
  }

  if (!gender || !(GENDERS as readonly string[]).includes(gender)) {
    errors.gender = ['Selecione um gênero.']
  }

  if (Object.keys(errors).length > 0) return { errors }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    if (isCreating) {
      await createPersonalData(token, {
        cpf,
        birthDate: toIsoDate(birthDate),
        phone,
        gender: gender as Gender,
      })
    } else {
      await updatePersonalData(token, {
        birthDate: toIsoDate(birthDate),
        phone,
        gender: gender as Gender,
      })
    }
  } catch {
    return { message: 'Erro ao salvar seus dados. Tente novamente.' }
  }

  revalidatePath('/perfil')
  return { success: true, message: 'Dados atualizados com sucesso.' }
}

export async function updateAvatar(
  _prevState: AvatarActionState,
  formData: FormData
): Promise<AvatarActionState> {
  const file = formData.get('avatar')
  if (!(file instanceof File) || file.size === 0) {
    return { error: 'Selecione uma imagem para enviar.' }
  }

  const validationError = validateAvatarFile(file)
  if (validationError) return { error: validationError }

  const token = await getSession()
  if (!token) redirect('/login')

  try {
    const { avatarUrl } = await uploadAvatar(token, file)
    revalidatePath('/perfil')
    return { avatarUrl: resolveMediaUrl(avatarUrl) }
  } catch {
    return { error: 'Erro ao enviar a imagem. Tente novamente.' }
  }
}

export async function deleteAvatar(
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  _prevState: AvatarActionState
): Promise<AvatarActionState> {
  const token = await getSession()
  if (!token) redirect('/login')

  try {
    await removeAvatar(token)
    revalidatePath('/perfil')
    return { avatarUrl: null }
  } catch {
    return { error: 'Erro ao remover a imagem. Tente novamente.' }
  }
}
