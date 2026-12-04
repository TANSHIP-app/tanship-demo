import { createFileRoute } from '@tanstack/react-router'

import { SubscriptionRecoveryPage } from '@/features/payments/subscription-recovery-page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateCheckoutRecoverySearch } from '@/lib/payment-navigation'

export const Route = createFileRoute('/checkout/recover')({
  validateSearch: validateCheckoutRecoverySearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'landing')
    return getRouteSeo({
      index: false,
      title: t('seo.checkoutRecover.title'),
      description: t('seo.checkoutRecover.description'),
      publicHref: '/checkout/recover',
      locale: match.context.locale,
    })
  },
  component: CheckoutRecoverRoute,
})

function CheckoutRecoverRoute() {
  const search = Route.useSearch()

  return (
    <SubscriptionRecoveryPage
      subscriptionId={search.subscriptionId}
      returnTo={search.returnTo}
      paymentMethodUpdated={search.paymentMethodUpdated}
    />
  )
}
