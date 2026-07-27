import { resolveMediaUrl } from '@/lib/media-url'
import type { User } from '@/types/user'
import { authenticatedFetch } from './cart.service'

export async function getCurrentUser(token: string): Promise<User> {
  const user = await authenticatedFetch<User>('/me', token, {
    cache: 'no-store',
  })
  return { ...user, avatarUrl: resolveMediaUrl(user.avatarUrl) }
}
