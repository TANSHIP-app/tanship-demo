import { createFileRoute } from '@tanstack/react-router'

import { CheckoutStatusPage } from '@/features/payments/checkout-status-page'
import { validateCheckoutResultSearch } from '@/lib/payment-navigation'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/checkout/cancel')({
  validateSearch: validateCheckoutResultSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'landing')
    return getRouteSeo({
      index: false,
      title: t('seo.checkoutCancel.title'),
      description: t('seo.checkoutCancel.description'),
      publicHref: '/checkout/cancel',
      locale: match.context.locale,
    })
  },
  component: CheckoutCancelRoute,
})

function CheckoutCancelRoute() {
  const search = Route.useSearch()

  return <CheckoutStatusPage kind="cancel" returnTo={search.returnTo} />
}
