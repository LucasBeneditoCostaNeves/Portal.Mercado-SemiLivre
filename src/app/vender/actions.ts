'use server'

import { redirect } from 'next/navigation'
import type { LoginFormState, RegisterFormState } from '@/domain/auth/types'
import { isValidEmail } from '@/domain/auth/validators'
import { ApiError } from '@/lib/http-client'
import { decodeJwt } from '@/lib/jwt'
import { setSession } from '@/lib/session'
import { authService } from '@/services/auth.service'

export async function registerAsSeller(
  _prevState: RegisterFormState,
  formData: FormData
): Promise<RegisterFormState> {
  const firstName = formData.get('firstName')?.toString().trim() ?? ''
  const lastName = formData.get('lastName')?.toString().trim() ?? ''
  const email = formData.get('email')?.toString().trim() ?? ''
  const password = formData.get('password')?.toString() ?? ''

  const errors: RegisterFormState['errors'] = {}

  if (!firstName) errors.firstName = ['Nome é obrigatório.']
  if (!lastName) errors.lastName = ['Sobrenome é obrigatório.']

  if (!email) {
    errors.email = ['E-mail é obrigatório.']
  } else if (!isValidEmail(email)) {
    errors.email = ['Digite um e-mail válido.']
  }

  if (!password) {
    errors.password = ['Senha é obrigatória.']
  } else if (password.length < 6) {
    errors.password = ['A senha deve ter pelo menos 6 caracteres.']
  }

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  const profileId = process.env.SELLER_PROFILE_ID
  if (!profileId) {
    return {
      success: false,
      message: 'Configuração interna ausente. Contate o administrador.',
    }
  }

  try {
    await authService.register({
      name: firstName,
      lastName,
      email,
      password,
      status: true,
      profileId,
    })
    return {
      success: true,
      message: 'Conta de fornecedor criada com sucesso! Entre para acessar o painel.',
    }
  } catch (err) {
    if (err instanceof ApiError) {
      const isEmailTaken =
        err.status === 409 ||
        (err.status === 400 && err.message.toLowerCase().includes('email'))
      if (isEmailTaken) {
        return { errors: { email: ['Este e-mail já está cadastrado.'] } }
      }
    }
    return { success: false, message: 'Erro inesperado. Tente novamente.' }
  }
}

export async function loginAsSeller(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const email = formData.get('email')?.toString().trim() ?? ''
  const password = formData.get('password')?.toString() ?? ''

  const errors: LoginFormState['errors'] = {}

  if (!email) {
    errors.email = ['E-mail é obrigatório.']
  } else if (!isValidEmail(email)) {
    errors.email = ['Digite um e-mail válido.']
  }

  if (!password) {
    errors.password = ['Senha é obrigatória.']
  } else if (password.length < 6) {
    errors.password = ['A senha deve ter pelo menos 6 caracteres.']
  }

  if (Object.keys(errors).length > 0) {
    return { errors }
  }

  let isSeller = false
  try {
    const { acess_token } = await authService.login(email, password)
    await setSession(acess_token)
    const payload = decodeJwt(acess_token)
    isSeller = payload?.profileId === process.env.SELLER_PROFILE_ID
  } catch (err) {
    if (err instanceof ApiError && err.status === 401) {
      return { success: false, message: 'E-mail ou senha incorretos.' }
    }
    return { success: false, message: 'Erro inesperado. Tente novamente.' }
  }

  if (!isSeller) {
    return {
      success: false,
      message:
        'Essa conta não é de fornecedor. Você continua conectado normalmente — acesse a loja pela página inicial ou cadastre uma conta de fornecedor acima.',
    }
  }

  redirect('/fornecedor')
}
