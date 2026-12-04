import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import type { SupportedLocale } from '@/i18n/locales'

export function getHomeRouteSeo(locale: SupportedLocale) {
  const t = getRouteTranslator(locale, 'landing')
  return getRouteSeo({
    title: t('seo.home.title'),
    description: t('seo.home.description'),
    publicHref: '/',
    locale,
  })
}
