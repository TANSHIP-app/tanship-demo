import { createFileRoute } from '@tanstack/react-router'

import { PayPalCapturePage } from '@/features/payments/paypal-capture-page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validatePayPalCompleteSearch } from '@/lib/payment-navigation'

export const Route = createFileRoute('/checkout/paypal/complete')({
  validateSearch: validatePayPalCompleteSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'landing')

    return getRouteSeo({
      index: false,
      title: t('seo.checkoutPayPalComplete.title'),
      description: t('seo.checkoutPayPalComplete.description'),
      publicHref: '/checkout/paypal/complete',
      locale: match.context.locale,
    })
  },
  component: PayPalCompleteRoute,
})

function PayPalCompleteRoute() {
  const search = Route.useSearch()

  return (
    <PayPalCapturePage
      orderId={search.orderId}
      providerOrderId={search.providerOrderId}
      returnTo={search.returnTo}
    />
  )
}
