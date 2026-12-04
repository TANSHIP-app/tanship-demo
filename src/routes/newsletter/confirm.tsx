import { createFileRoute } from '@tanstack/react-router'

import { NewsletterConfirmPage } from '@/features/newsletter/confirm-page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateNewsletterConfirmSearch } from '@/lib/newsletter-navigation'

export const Route = createFileRoute('/newsletter/confirm')({
  validateSearch: validateNewsletterConfirmSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'newsletter')
    return getRouteSeo({
      title: t('pages.confirm.seo.title'),
      description: t('pages.confirm.seo.description'),
      publicHref: '/newsletter/confirm',
      locale: match.context.locale,
      index: false,
    })
  },
  component: NewsletterConfirmRoute,
})

function NewsletterConfirmRoute() {
  const { token } = Route.useSearch()
  return <NewsletterConfirmPage token={token} />
}
