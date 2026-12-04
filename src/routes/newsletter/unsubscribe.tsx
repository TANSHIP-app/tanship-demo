import { createFileRoute } from '@tanstack/react-router'

import { NewsletterUnsubscribePage } from '@/features/newsletter/unsubscribe-page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateNewsletterUnsubscribeSearch } from '@/lib/newsletter-navigation'

export const Route = createFileRoute('/newsletter/unsubscribe')({
  validateSearch: validateNewsletterUnsubscribeSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'newsletter')
    return getRouteSeo({
      title: t('pages.unsubscribe.seo.title'),
      description: t('pages.unsubscribe.seo.description'),
      publicHref: '/newsletter/unsubscribe',
      locale: match.context.locale,
      index: false,
    })
  },
  component: NewsletterUnsubscribeRoute,
})

function NewsletterUnsubscribeRoute() {
  const { token } = Route.useSearch()
  return <NewsletterUnsubscribePage token={token} />
}
