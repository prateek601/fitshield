const MAX_BYTES = 10 * 1024 * 1024
const ACCEPTED_MIME = new Set([
  'application/pdf',
  'image/jpeg',
  'image/png',
  'image/webp',
])
const ACCEPTED_EXT = /\.(pdf|jpe?g|png|webp)$/i

export const MENU_ACCEPT_ATTR =
  '.pdf,.jpg,.jpeg,.png,.webp,application/pdf,image/jpeg,image/png,image/webp'

function isAcceptedType(file) {
  if (file.type && ACCEPTED_MIME.has(file.type)) return true
  return ACCEPTED_EXT.test(file.name)
}

export function validateMenuFile(file) {
  if (!file) return 'No file selected.'
  if (!isAcceptedType(file)) {
    return 'Only PDF, JPG, PNG, and WEBP files are allowed.'
  }
  if (file.size > MAX_BYTES) {
    return 'File must be 10 MB or smaller.'
  }
  return null
}
