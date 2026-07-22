import type { User } from '@/types/user'
import { authenticatedFetch } from './cart.service'

export async function getCurrentUser(token: string): Promise<User> {
  return authenticatedFetch<User>('/me', token, { cache: 'no-store' })
}
