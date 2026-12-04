import type { TFunction } from 'i18next'

import { buildAuthPageHref } from '@/lib/auth-redirect'
import type { SupportedLocale } from '@/i18n/locales'
import type {
  BillingInterval,
  MembershipTier,
  PriceId,
  ProductId,
} from '@/data/demo-data'

export type PublicPricingProduct = {
  productId: ProductId
  monthlyPrice: number
  yearlyPrice: number
  popular: boolean
}

export type PublicPricingContent = {
  id: ProductId
  productId: ProductId
  name: string
  description: string
  includesPrevious: string
  features: Array<{ id: string; label: string }>
  popular: boolean
  price: string
  frequencyLabel: string
  billingInterval?: BillingInterval
  priceId: PriceId
}

export type PublicPricingActionConfig =
  | {
      kind: 'free'
      href: string
      label: string
    }
  | {
      kind: 'paid'
      productId: ProductId
      priceId: PriceId
      billingInterval?: BillingInterval
      returnTo: string
      label: string
      ariaLabel?: string
    }

export type PublicPricingActionConfigOptions = {
  locale: SupportedLocale
  returnTo: string
  getStartedLabel: string
  subscribeLabel: string
  buyLifetimeLabel: string
  ariaLabel?: string
}

export const PUBLIC_PRICING_PRODUCTS: PublicPricingProduct[] = [
  {
    productId: 'free',
    monthlyPrice: 0,
    yearlyPrice: 0,
    popular: false,
  },
  {
    productId: 'pro',
    monthlyPrice: 19,
    yearlyPrice: 15,
    popular: true,
  },
  {
    productId: 'lifetime',
    monthlyPrice: 299,
    yearlyPrice: 299,
    popular: false,
  },
]

export function getPublicPricingDisplayPrice(
  product: PublicPricingProduct,
  isYearly: boolean,
) {
  if (product.productId === 'lifetime') {
    return `$${product.monthlyPrice}`
  }

  if (product.productId === 'free') {
    return '$0'
  }

  return `$${isYearly ? product.yearlyPrice : product.monthlyPrice}`
}

export function getPublicPricingCheckoutConfig(
  product: PublicPricingProduct,
  isYearly: boolean,
): {
  priceId: PriceId
  billingInterval?: BillingInterval
} {
  if (product.productId === 'lifetime') {
    return { priceId: 'lifetime' }
  }

  if (product.productId === 'free') {
    return { priceId: 'pro_monthly' }
  }

  return {
    priceId: isYearly ? 'pro_yearly' : 'pro_monthly',
    billingInterval: isYearly ? 'year' : 'month',
  }
}

export function isPlanDisabled(
  planProductId: ProductId,
  currentTier: MembershipTier,
) {
  if (currentTier === 'free' || planProductId === 'free') {
    return false
  }

  if (currentTier === 'lifetime') {
    return true
  }

  return planProductId === currentTier
}

export function getPublicPricingContent(
  t: TFunction<'landing'>,
  isYearly: boolean,
): PublicPricingContent[] {
  return PUBLIC_PRICING_PRODUCTS.map((product) => {
    const checkoutConfig = getPublicPricingCheckoutConfig(product, isYearly)
    const features = t(`pricing.plans.${product.productId}.features`, {
      ns: 'landing',
      returnObjects: true,
    }) as readonly string[]

    return {
      id: product.productId,
      productId: product.productId,
      name: t(`pricing.plans.${product.productId}.name`, { ns: 'landing' }),
      description: t(`pricing.plans.${product.productId}.description`, { ns: 'landing' }),
      includesPrevious: t(`pricing.plans.${product.productId}.previous`, { ns: 'landing' }),
      features: features.map((label, featureIndex) => ({
        id: `${product.productId}-feature-${featureIndex + 1}`,
        label,
      })),
      popular: product.popular,
      price: getPublicPricingDisplayPrice(product, isYearly),
      frequencyLabel:
        product.productId === 'lifetime'
          ? t('pricing.oneTime', { ns: 'landing' })
          : t('pricing.perMonth', { ns: 'landing' }),
      billingInterval:
        product.productId === 'pro' ? checkoutConfig.billingInterval : undefined,
      priceId:
        product.productId === 'free' ? 'pro_monthly' : checkoutConfig.priceId,
    }
  })
}

export function getPublicPricingActionConfig(
  plan: PublicPricingContent,
  options: PublicPricingActionConfigOptions,
): PublicPricingActionConfig {
  if (plan.productId === 'free') {
    return {
      kind: 'free',
      href: buildAuthPageHref('/sign-up', options.locale),
      label: options.getStartedLabel,
    }
  }

  return {
    kind: 'paid',
    productId: plan.productId,
    priceId: plan.priceId,
    billingInterval: plan.billingInterval,
    returnTo: options.returnTo,
    label:
      plan.productId === 'lifetime'
        ? options.buyLifetimeLabel
        : options.subscribeLabel,
    ariaLabel: options.ariaLabel,
  }
}
