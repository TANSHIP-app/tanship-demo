export const PROFILE_FIELD_LIMITS = {
  firstName: 100,
  lastName: 100,
  company: 200,
  phone: 32,
  location: 200,
  website: 2048,
  role: 200,
  bio: 2000,
} as const

export type ProfileValueError = 'required' | 'too_long' | 'invalid_url'

export type ProfileValueResult =
  | { ok: true; value: string | null }
  | { ok: false; error: ProfileValueError }

function characterCount(value: string) {
  return [...value].length
}

export function normalizeRequiredProfileText(
  value: unknown,
  maximum: number,
): ProfileValueResult {
  if (typeof value !== 'string') return { ok: false, error: 'required' }
  const normalized = value.normalize('NFC').trim()

  if (normalized.length === 0) return { ok: false, error: 'required' }
  if (characterCount(normalized) > maximum) {
    return { ok: false, error: 'too_long' }
  }

  return { ok: true, value: normalized }
}

export function normalizeOptionalProfileText(
  value: unknown,
  maximum: number,
): ProfileValueResult {
  if (typeof value !== 'string' && value !== null) {
    return { ok: false, error: 'too_long' }
  }
  if (value === null) return { ok: true, value: null }

  const normalized = value.normalize('NFC').trim()
  if (characterCount(normalized) > maximum) {
    return { ok: false, error: 'too_long' }
  }

  return { ok: true, value: normalized || null }
}

export function normalizeProfileWebsite(value: unknown): ProfileValueResult {
  const normalized = normalizeOptionalProfileText(
    value,
    PROFILE_FIELD_LIMITS.website,
  )
  if (!normalized.ok || normalized.value === null) return normalized

  const candidate = /^[a-z][a-z\d+.-]*:/i.test(normalized.value)
    ? normalized.value
    : `https://${normalized.value}`

  try {
    const url = new URL(candidate)
    if (url.protocol !== 'http:' && url.protocol !== 'https:') {
      return { ok: false, error: 'invalid_url' }
    }
    return { ok: true, value: url.toString() }
  } catch {
    return { ok: false, error: 'invalid_url' }
  }
}
