import { DATE_LOCALES } from './constants'

export function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

export function isConfigured(value) {
  return typeof value === 'string' && value.trim().length > 0
}

export function isHttpUrl(value) {
  return typeof value === 'string' && /^https?:\/\//i.test(value.trim())
}

export function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function isValidPhone(value) {
  const digits = value.replace(/\D/g, '')
  if (digits.length === 10) return /^[6-9]\d{9}$/.test(digits)
  if (digits.length === 12 && digits.startsWith('91')) return /^91[6-9]\d{9}$/.test(digits)
  return false
}

export function formatDate(iso, language) {
  const [year, month, day] = iso.split('-').map(Number)
  const date = new Date(year, month - 1, day)
  return new Intl.DateTimeFormat(DATE_LOCALES[language] || 'en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(date)
}

export function formatMessage(template, values) {
  return Object.entries(values).reduce(
    (text, [key, value]) => text.replaceAll(`{${key}}`, String(value)),
    template,
  )
}

export function blogSearchText(post) {
  return ['en', 'gu', 'hi']
    .flatMap((language) => [
      post.title?.[language],
      post.excerpt?.[language],
      ...(post.content?.[language] || []),
    ])
    .filter(Boolean)
    .join(' ')
    .toLocaleLowerCase()
}

export function shareLinks(url, title) {
  const encodedUrl = encodeURIComponent(url)
  const encodedText = encodeURIComponent(`${title} ${url}`)
  return {
    whatsapp: `https://wa.me/?text=${encodedText}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    email: `mailto:?subject=${encodeURIComponent(title)}&body=${encodeURIComponent(url)}`,
  }
}
