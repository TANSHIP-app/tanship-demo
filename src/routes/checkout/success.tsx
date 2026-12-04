import { createFileRoute } from '@tanstack/react-router'

import { CheckoutStatusPage } from '@/features/payments/checkout-status-page'
import { validateCheckoutResultSearch } from '@/lib/payment-navigation'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/checkout/success')({
  validateSearch: validateCheckoutResultSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'landing')
    return getRouteSeo({
      index: false,
      title: t('seo.checkoutSuccess.title'),
      description: t('seo.checkoutSuccess.description'),
      publicHref: '/checkout/success',
      locale: match.context.locale,
    })
  },
  component: CheckoutSuccessRoute,
})

function CheckoutSuccessRoute() {
  const search = Route.useSearch()

  return <CheckoutStatusPage kind="success" returnTo={search.returnTo} />
}
