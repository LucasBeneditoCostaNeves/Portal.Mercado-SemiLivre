const BASE_URL = process.env.NEXT_PUBLIC_API_URL

async function parseErrorMessage(res: Response): Promise<string> {
  try {
    const body = await res.json()
    if (typeof body?.message === 'string') return body.message
  } catch {
    // resposta sem JSON
  }
  return res.statusText
}

export async function uploadAvatar(
  token: string,
  file: File
): Promise<{ avatarUrl: string }> {
  const formData = new FormData()
  formData.append('avatar', file)

  const res = await fetch(`${BASE_URL}/me/avatar`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: formData,
  })

  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await parseErrorMessage(res)}`)
  }

  return res.json() as Promise<{ avatarUrl: string }>
}

export async function removeAvatar(token: string): Promise<void> {
  const res = await fetch(`${BASE_URL}/me/avatar`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  })

  if (!res.ok) {
    throw new Error(`API ${res.status}: ${await parseErrorMessage(res)}`)
  }
}
