import { getSupportedLocale } from '@/i18n/format'
import type { SupportedLocale } from '@/i18n/locales'
import { getLocaleFromPublicHref, localizePublicHref } from '@/i18n/public-url'

const LOCAL_ORIGIN = 'http://auth.local'

export type CheckEmailMode = 'verify-email' | 'reset-password'

export function getLocalizedDashboardHref(locale: SupportedLocale) {
  return localizePublicHref('/dashboard', locale)
}

export function getLocalizedDashboardBillingHref(locale: SupportedLocale) {
  return localizePublicHref('/dashboard?view=settings-billing', locale)
}

function getValidatedAuthRedirect(candidate: string | null | undefined) {
  if (!candidate || !candidate.startsWith('/') || candidate.startsWith('//')) {
    return null
  }

  try {
    const url = new URL(candidate, LOCAL_ORIGIN)

    if (url.origin !== LOCAL_ORIGIN || !url.pathname.startsWith('/')) {
      return null
    }

    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return null
  }
}

export function normalizeAuthRedirect(
  candidate: string | null | undefined,
  fallbackHref: string,
) {
  return getValidatedAuthRedirect(candidate) ?? fallbackHref
}

export function getClientAuthLocale() {
  if (typeof window === 'undefined') {
    return 'en' as const
  }

  return getLocaleFromPublicHref(window.location.pathname)
}

export function getClientRedirectTarget(search: string, locale = getClientAuthLocale()) {
  const fallbackHref = getLocalizedDashboardHref(locale)
  const redirect = new URLSearchParams(search).get('redirect')

  return normalizeAuthRedirect(redirect, fallbackHref)
}

export function getRedirectSearchParam(search: string) {
  return getValidatedAuthRedirect(new URLSearchParams(search).get('redirect'))
}

export function validateAuthRedirectSearch(search: Record<string, unknown>) {
  return {
    redirect: getValidatedAuthRedirect(
      typeof search.redirect === 'string' ? search.redirect : null,
    ),
  }
}

export function buildAuthPageHref(
  publicHref: string,
  locale: SupportedLocale,
  redirectTarget?: string | null,
) {
  const href = localizePublicHref(publicHref, locale)

  if (!redirectTarget) {
    return href
  }

  const url = new URL(href, LOCAL_ORIGIN)
  url.searchParams.set('redirect', redirectTarget)

  return `${url.pathname}${url.search}${url.hash}`
}

export function getClientAuthPageHref(
  publicHref: string,
  search: string,
  locale = getClientAuthLocale(),
) {
  return buildAuthPageHref(publicHref, locale, getRedirectSearchParam(search))
}

export function buildCheckEmailHref(
  locale: SupportedLocale,
  mode: CheckEmailMode,
  redirectHref?: string | null,
) {
  return buildAuthPageHref(`/check-email?mode=${mode}`, locale, redirectHref)
}

export function buildAuthErrorHref(
  locale: SupportedLocale,
  reason?: string,
  redirectHref?: string | null,
) {
  const baseHref = localizePublicHref('/auth-error', locale)
  const url = new URL(baseHref, LOCAL_ORIGIN)

  if (reason) {
    url.searchParams.set('reason', reason)
  }

  if (redirectHref) {
    url.searchParams.set('redirect', redirectHref)
  }

  return `${url.pathname}${url.search}${url.hash}`
}

export function getLocaleFromLanguage(language?: string) {
  return getSupportedLocale(language)
}
