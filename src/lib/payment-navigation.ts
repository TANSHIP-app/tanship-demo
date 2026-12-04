import type { SupportedLocale } from '@/i18n/locales'
import { localizePublicHref } from '@/i18n/public-url'

import type { BillingInterval, PriceId, ProductId } from '@/data/demo-data'

const LOCAL_ORIGIN = 'http://payments.local'

function getValidatedRelativeHref(candidate: string | null | undefined) {
  if (!candidate || !candidate.startsWith('/') || candidate.startsWith('//')) {
    return null
  }

  try {
    const url = new URL(candidate, LOCAL_ORIGIN)

    if (url.origin !== LOCAL_ORIGIN || !url.pathname.startsWith('/')) {
      return null
    }

    return `${url.pathname}${url.search}${url.hash}`
  } catch {
    return null
  }
}

export function normalizePaymentReturnTo(
  candidate: string | null | undefined,
  fallbackHref: string,
) {
  return getValidatedRelativeHref(candidate) ?? fallbackHref
}

export function buildCheckoutStartHref({
  locale,
  productId,
  priceId,
  billingInterval,
  returnTo,
}: {
  locale: SupportedLocale
  productId: ProductId
  priceId: PriceId
  billingInterval?: BillingInterval
  returnTo?: string | null
}) {
  const url = new URL(localizePublicHref('/checkout/start', locale), LOCAL_ORIGIN)

  url.searchParams.set('productId', productId)
  url.searchParams.set('priceId', priceId)

  if (billingInterval) {
    url.searchParams.set('billingInterval', billingInterval)
  }

  if (returnTo) {
    url.searchParams.set('returnTo', returnTo)
  }

  return `${url.pathname}${url.search}${url.hash}`
}

export function validateCheckoutStartSearch(search: Record<string, unknown>) {
  const billingInterval: BillingInterval | undefined =
    search.billingInterval === 'month' || search.billingInterval === 'year'
      ? search.billingInterval
      : undefined

  const productId =
    typeof search.productId === 'string' ? search.productId : null
  const priceId = typeof search.priceId === 'string' ? search.priceId : null
  const returnTo = getValidatedRelativeHref(
    typeof search.returnTo === 'string' ? search.returnTo : null,
  )

  return {
    productId,
    priceId,
    billingInterval,
    returnTo,
  }
}

export function validateCheckoutResultSearch(search: Record<string, unknown>) {
  return {
    checkoutId:
      typeof search.checkout_id === 'string' ? search.checkout_id : null,
    orderId:
      typeof search.order_id === 'string' ? search.order_id : null,
    requestId:
      typeof search.ref_id === 'string' ? search.ref_id : null,
    customerId:
      typeof search.customer_id === 'string' ? search.customer_id : null,
    subscriptionId:
      typeof search.subscription_id === 'string'
        ? search.subscription_id
        : null,
    productId:
      typeof search.product_id === 'string' ? search.product_id : null,
    signature:
      typeof search.signature === 'string' ? search.signature : null,
    returnTo: getValidatedRelativeHref(
      typeof search.returnTo === 'string' ? search.returnTo : null,
    ),
  }
}

export function validateCheckoutRecoverySearch(search: Record<string, unknown>) {
  return {
    subscriptionId:
      typeof search.subscriptionId === 'string' && search.subscriptionId.length > 0
        ? search.subscriptionId
        : null,
    returnTo: getValidatedRelativeHref(
      typeof search.returnTo === 'string' ? search.returnTo : null,
    ),
    paymentMethodUpdated:
      search.paymentMethodUpdated === '1' ? ('1' as const) : null,
  }
}

export function validatePayPalCompleteSearch(search: Record<string, unknown>) {
  return {
    orderId: typeof search.ref_id === 'string' ? search.ref_id : null,
    providerOrderId: typeof search.token === 'string' ? search.token : null,
    returnTo: getValidatedRelativeHref(
      typeof search.returnTo === 'string' ? search.returnTo : null,
    ),
  }
}
