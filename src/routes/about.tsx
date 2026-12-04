import { createFileRoute } from '@tanstack/react-router'
import { MarketingAboutPage } from '@/features/landing/about-page-content'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/about')({
  head: ({ match }) => {
    const locale = match.context.locale
    const t = getRouteTranslator(locale, 'landing')
    return getRouteSeo({
      title: t('seo.about.title'),
      description: t('seo.about.description'),
      publicHref: '/about',
      locale,
    })
  },
  component: AboutRoute,
})

function AboutRoute() {
  return <MarketingAboutPage />
}
