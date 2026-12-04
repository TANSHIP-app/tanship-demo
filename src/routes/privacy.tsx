import { createFileRoute } from '@tanstack/react-router'
import { PrivacyPage } from '@/features/landing/privacy-page-content'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/privacy')({
  head: ({ match }) => {
    const locale = match.context.locale
    const t = getRouteTranslator(locale, 'landing')
    return getRouteSeo({
      title: t('seo.privacy.title'),
      description: t('seo.privacy.description'),
      publicHref: '/privacy',
      locale,
    })
  },
  component: PrivacyRoute,
})

function PrivacyRoute() {
  return <PrivacyPage />
}
