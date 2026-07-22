import type { CepResult } from '@/types/cep'

const VIACEP_TIMEOUT_MS = 5000

type ViaCepResponse = {
  erro?: boolean
  logradouro?: string
  bairro?: string
  localidade?: string
  uf?: string
}

export async function getAddressByCep(cep: string): Promise<CepResult> {
  const digits = cep.replace(/\D/g, '')

  const response = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
    signal: AbortSignal.timeout(VIACEP_TIMEOUT_MS),
  })

  if (!response.ok) {
    throw new Error('Falha ao consultar o CEP')
  }

  const data: ViaCepResponse = await response.json()

  if (data.erro) {
    return { found: false }
  }

  return {
    found: true,
    street: data.logradouro ?? '',
    neighborhood: data.bairro ?? '',
    city: data.localidade ?? '',
    state: data.uf ?? '',
  }
}
