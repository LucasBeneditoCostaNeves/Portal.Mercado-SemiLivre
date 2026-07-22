export const GENDERS = ['MALE', 'FEMALE', 'OTHER', 'PREFER_NOT_TO_SAY'] as const

export type Gender = (typeof GENDERS)[number]

export const GENDER_LABELS: Record<Gender, string> = {
  MALE: 'Masculino',
  FEMALE: 'Feminino',
  OTHER: 'Outro',
  PREFER_NOT_TO_SAY: 'Prefiro não informar',
}

export type PersonalData = {
  id: string
  cpf: string
  birthDate: string
  phone: string
  gender: Gender
  userId: string
  createdAt: string
  updatedAt: string
}

export type CreatePersonalDataPayload = {
  cpf: string
  birthDate: string
  phone: string
  gender: Gender
}

export type UpdatePersonalDataPayload = {
  birthDate?: string
  phone?: string
  gender?: Gender
}
