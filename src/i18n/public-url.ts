import { defaultLocale, type SupportedLocale } from './locales'

const URL_BASE = 'http://i18n.local'
const ABSOLUTE_URL_PATTERN = /^[a-z][a-z\d+.-]*:/i

function hasChinesePrefix(pathname: string) {
  const lower = pathname.toLowerCase()
  return lower === '/zh' || lower.startsWith('/zh/')
}

function hasEnglishAliasPrefix(pathname: string) {
  const lower = pathname.toLowerCase()
  return lower === '/en' || lower.startsWith('/en/')
}

export function getCanonicalEnglishAliasHref(publicHref: string) {
  const isAbsolute = ABSOLUTE_URL_PATTERN.test(publicHref)
  const url = new URL(publicHref, URL_BASE)

  if (!hasEnglishAliasPrefix(url.pathname)) {
    return null
  }

  const pathname = url.pathname.slice('/en'.length)
  url.pathname = `/${pathname.replace(/^\/+/, '')}`

  return isAbsolute ? url.href : `${url.pathname}${url.search}${url.hash}`
}

export function getLocaleFromPublicHref(publicHref: string): SupportedLocale {
  const url = new URL(publicHref, URL_BASE)

  return hasChinesePrefix(url.pathname) ? 'zh' : defaultLocale
}

export function localizePublicHref(
  publicHref: string,
  locale: SupportedLocale,
) {
  const isAbsolute = ABSOLUTE_URL_PATTERN.test(publicHref)
  const url = new URL(publicHref, URL_BASE)
  const pathname = hasChinesePrefix(url.pathname)
    ? url.pathname.slice('/zh'.length) || '/'
    : url.pathname

  url.pathname = locale === 'zh' ? `/zh${pathname === '/' ? '' : pathname}` : pathname

  return isAbsolute ? url.href : `${url.pathname}${url.search}${url.hash}`
}
