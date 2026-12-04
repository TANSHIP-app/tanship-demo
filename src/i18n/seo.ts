import type { Namespace, TFunction } from 'i18next'

import { BRAND_NAME } from '@/lib/brand'
import { createI18nInstance } from './instance'
import type { SupportedLocale } from './locales'
import { localizePublicHref } from './public-url'

export function getRouteTranslator<const N extends Namespace>(
  locale: SupportedLocale,
  namespace: N,
) {
  return createI18nInstance(locale).getFixedT(locale, namespace) as TFunction<N>
}

export function getLocalizedSeoLinks(
  publicHref: string,
  locale: SupportedLocale,
  translated: boolean,
) {
  const englishHref = localizePublicHref(publicHref, 'en')
  const chineseHref = localizePublicHref(publicHref, 'zh')

  if (!translated) {
    return [
      { rel: 'canonical', href: englishHref },
      { rel: 'alternate', hrefLang: 'en', href: englishHref },
      { rel: 'alternate', hrefLang: 'x-default', href: englishHref },
    ]
  }

  return [
    { rel: 'canonical', href: locale === 'zh' ? chineseHref : englishHref },
    { rel: 'alternate', hrefLang: 'en', href: englishHref },
    { rel: 'alternate', hrefLang: 'zh-CN', href: chineseHref },
    { rel: 'alternate', hrefLang: 'x-default', href: englishHref },
  ]
}

export function getRouteSeo({
  title,
  description,
  publicHref,
  locale,
  translated = true,
  index = true,
}: {
  title: string
  description: string
  publicHref: string
  locale: SupportedLocale
  translated?: boolean
  index?: boolean
}) {
  const brandedTitle = `${title} | ${BRAND_NAME}`

  return {
    meta: [
      { title: brandedTitle },
      { name: 'description', content: description },
      ...(!index
        ? [{ name: 'robots' as const, content: 'noindex, follow' }]
        : []),
      { property: 'og:title', content: brandedTitle },
      { property: 'og:description', content: description },
      { property: 'og:type', content: 'website' },
      { property: 'og:locale', content: locale === 'zh' ? 'zh_CN' : 'en_US' },
      { name: 'twitter:card', content: 'summary' },
      { name: 'twitter:title', content: brandedTitle },
      { name: 'twitter:description', content: description },
    ],
    links: getLocalizedSeoLinks(publicHref, locale, translated),
  }
}
