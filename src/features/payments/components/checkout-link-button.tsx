"use client"

import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { AppLink } from '@/components/app-link'
import { buildAuthPageHref } from '@/lib/auth-redirect'
import { buildCheckoutStartHref } from '@/lib/payment-navigation'
import { getLocaleFromLanguage } from '@/lib/auth-redirect'
import { useAuthSession } from '@/hooks/use-auth-session'
import { Route as RootRoute } from '@/routes/__root'
import type { BillingInterval, PriceId, ProductId } from '@/data/demo-data'

export function CheckoutLinkButton({
  productId,
  priceId,
  billingInterval,
  returnTo,
  disabled = false,
  variant = 'secondary',
  size = 'default',
  className,
  ariaLabel,
  children,
}: {
  productId: ProductId
  priceId: PriceId
  billingInterval?: BillingInterval
  returnTo: string
  disabled?: boolean
  variant?: 'default' | 'secondary'
  size?: 'default' | 'lg'
  className?: string
  ariaLabel?: string
  children: React.ReactNode
}) {
  const { i18n } = useTranslation('landing')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const { session: initialSession } = RootRoute.useLoaderData()
  const { data: session, isPending } = useAuthSession()
  const effectiveSession = isPending ? (session ?? initialSession) : session
  const checkoutStartHref = buildCheckoutStartHref({
    locale,
    productId,
    priceId,
    billingInterval,
    returnTo,
  })
  const href = effectiveSession?.user
    ? checkoutStartHref
    : buildAuthPageHref('/sign-up', locale, checkoutStartHref)

  return (
    <Button
      asChild={!disabled}
      className={className}
      disabled={disabled}
      size={size}
      variant={variant}
    >
      {disabled ? (
        <span>{children}</span>
      ) : (
        <AppLink href={href} aria-label={ariaLabel}>
          {children}
        </AppLink>
      )}
    </Button>
  )
}
