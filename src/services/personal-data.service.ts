import type {
  CreatePersonalDataPayload,
  PersonalData,
  UpdatePersonalDataPayload,
} from '@/types/personal-data'
import { authenticatedFetch } from './cart.service'

export async function getPersonalData(
  token: string
): Promise<PersonalData | null> {
  try {
    return await authenticatedFetch<PersonalData>('/me/personal-data', token, {
      cache: 'no-store',
    })
  } catch (err) {
    if (err instanceof Error && /API 404/.test(err.message)) return null
    throw err
  }
}

export async function createPersonalData(
  token: string,
  payload: CreatePersonalDataPayload
): Promise<PersonalData> {
  return authenticatedFetch<PersonalData>('/me/personal-data', token, {
    method: 'POST',
    body: JSON.stringify(payload),
  })
}

export async function updatePersonalData(
  token: string,
  payload: UpdatePersonalDataPayload
): Promise<void> {
  await authenticatedFetch<unknown>('/me/personal-data', token, {
    method: 'PUT',
    body: JSON.stringify(payload),
  })
}
