import type { LocationRewrite } from '@tanstack/react-router'

import { defaultLocale, type SupportedLocale } from './locales'
import {
  getCanonicalEnglishAliasHref,
  getLocaleFromPublicHref,
  localizePublicHref,
} from './public-url'

export function createLocaleRewrite(): LocationRewrite {
  let locale: SupportedLocale | undefined
  let usesEnglishAlias: boolean | undefined
  let initialAliasPublicUrl: URL | undefined
  let initialAliasCanonicalUrl: URL | undefined

  return {
    input: ({ url }) => {
      const canonicalEnglishHref = getCanonicalEnglishAliasHref(url.href)
      locale ??= getLocaleFromPublicHref(url.href)

      if (usesEnglishAlias === undefined) {
        usesEnglishAlias = canonicalEnglishHref !== null

        if (canonicalEnglishHref) {
          initialAliasPublicUrl = new URL(url.href)
          initialAliasCanonicalUrl = new URL(canonicalEnglishHref)
        }
      }

      return new URL(
        canonicalEnglishHref ?? localizePublicHref(url.href, 'en'),
      )
    },
    output: ({ url }) => {
      if (
        initialAliasPublicUrl &&
        initialAliasCanonicalUrl &&
        url.pathname === initialAliasCanonicalUrl.pathname &&
        url.search === initialAliasCanonicalUrl.search &&
        url.hash === initialAliasCanonicalUrl.hash
      ) {
        return new URL(initialAliasPublicUrl)
      }

      const publicUrl = new URL(
        localizePublicHref(url.href, locale ?? defaultLocale),
      )

      if (usesEnglishAlias) {
        publicUrl.pathname = `/en${publicUrl.pathname === '/' ? '' : publicUrl.pathname}`
      }

      return publicUrl
    },
  }
}
