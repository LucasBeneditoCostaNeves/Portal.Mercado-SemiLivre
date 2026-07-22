const API_URL = process.env.NEXT_PUBLIC_API_URL

export function resolveMediaUrl(url: string): string
export function resolveMediaUrl(url: string | null): string | null
export function resolveMediaUrl(url: string | null): string | null {
  if (!url) return null
  if (/^https?:\/\//i.test(url)) return url
  return `${API_URL}${url}`
}
