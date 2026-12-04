import { createFileRoute } from '@tanstack/react-router'

import { CheckoutStartPage } from '@/features/payments/checkout-start-page'
import { validateCheckoutStartSearch } from '@/lib/payment-navigation'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/checkout/start')({
  validateSearch: validateCheckoutStartSearch,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'landing')
    return getRouteSeo({
      index: false,
      title: t('seo.checkoutStart.title'),
      description: t('seo.checkoutStart.description'),
      publicHref: '/checkout/start',
      locale: match.context.locale,
    })
  },
  component: CheckoutStartRoute,
})

function CheckoutStartRoute() {
  const search = Route.useSearch()

  return (
    <CheckoutStartPage
      productId={
        search.productId === 'free' ||
        search.productId === 'pro' ||
        search.productId === 'lifetime'
          ? search.productId
          : null
      }
      priceId={
        search.priceId === 'pro_monthly' ||
        search.priceId === 'pro_yearly' ||
        search.priceId === 'lifetime'
          ? search.priceId
          : null
      }
      billingInterval={search.billingInterval}
      returnTo={search.returnTo}
    />
  )
}
