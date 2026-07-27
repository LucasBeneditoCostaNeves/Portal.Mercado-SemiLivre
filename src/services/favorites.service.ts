import type {
  FavoriteItem,
  FavoritesList,
  FavoriteStatus,
} from '@/types/favorites'
import { resolveMediaUrl } from '@/lib/media-url'
import { authenticatedFetch } from './cart.service'

export async function getFavorites(
  token: string,
  page = 1,
  limit = 20
): Promise<FavoritesList> {
  const data = await authenticatedFetch<FavoritesList>(
    `/favorites?page=${page}&limit=${limit}`,
    token,
    { cache: 'no-store' }
  )
  return {
    ...data,
    items: data.items.map((item) => ({
      ...item,
      thumbnail: resolveMediaUrl(item.thumbnail),
    })),
  }
}

export async function checkFavorite(
  token: string,
  productId: string
): Promise<FavoriteStatus> {
  return authenticatedFetch<FavoriteStatus>(
    `/favorites/check/${productId}`,
    token,
    {
      cache: 'no-store',
    }
  )
}

export async function addFavorite(
  token: string,
  productId: string
): Promise<{ id: string; productId: string }> {
  return authenticatedFetch<{ id: string; productId: string }>(
    '/favorites',
    token,
    {
      method: 'POST',
      body: JSON.stringify({ productId }),
    }
  )
}

export async function removeFavorite(
  token: string,
  favoriteId: string
): Promise<void> {
  return authenticatedFetch<void>(`/favorites/${favoriteId}`, token, {
    method: 'DELETE',
  })
}

export async function getFavoritesMap(
  token: string
): Promise<Record<string, string>> {
  const data = await getFavorites(token, 1, 100).catch(() => null)
  if (!data) return {}
  return Object.fromEntries(
    data.items.map((item) => [item.productId, item.favoriteId])
  )
}

// Additive variant that surfaces load failures instead of silently returning
// an empty map — lets callers distinguish "no favorites" from "couldn't load
// favorites" without changing getFavoritesMap's existing contract/callers.
export async function getFavoritesMapWithStatus(
  token: string
): Promise<{ map: Record<string, string>; failed: boolean }> {
  try {
    const data = await getFavorites(token, 1, 100)
    return {
      map: Object.fromEntries(
        data.items.map((item) => [item.productId, item.favoriteId])
      ),
      failed: false,
    }
  } catch {
    return { map: {}, failed: true }
  }
}
