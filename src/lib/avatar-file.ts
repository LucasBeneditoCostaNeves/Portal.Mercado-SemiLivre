const ALLOWED_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp']
const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024

export function validateAvatarFile(file: File): string | null {
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    return 'Formato inválido. Envie uma imagem JPEG, PNG ou WEBP.'
  }
  if (file.size > MAX_FILE_SIZE_BYTES) {
    return 'A imagem deve ter no máximo 5MB.'
  }
  return null
}
