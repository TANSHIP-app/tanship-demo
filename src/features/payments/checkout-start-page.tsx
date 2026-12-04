"use client"

import { useTranslation } from 'react-i18next'

import { AppLink } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import type { BillingInterval, PriceId, ProductId } from '@/data/demo-data'
import { localizePublicHref } from '@/i18n/public-url'
import { getLocaleFromLanguage } from '@/lib/auth-redirect'
import { showDemoAction } from '@/lib/demo-action'
import { normalizePaymentReturnTo } from '@/lib/payment-navigation'
import { typographyVariants } from '@/lib/typography'

export function CheckoutStartPage({
  productId,
  priceId,
  billingInterval: _billingInterval,
  returnTo,
}: {
  productId: ProductId | null
  priceId: PriceId | null
  billingInterval?: BillingInterval
  returnTo?: string | null
}) {
  const { t, i18n } = useTranslation('landing')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const safeReturnTo = normalizePaymentReturnTo(
    returnTo,
    localizePublicHref('/#pricing', locale),
  )
  const validSelection = Boolean(productId && priceId)

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle role="heading" aria-level={1} className={typographyVariants({ role: 'surfaceTitle' })}>
            {t('payments.start.title')}
          </CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>
            {t('payments.start.errorDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className={typographyVariants({ role: 'supporting' })}>
            {validSelection
              ? t('demo.actionUnavailable', { ns: 'common' })
              : t('payments.start.invalidSelection')}
          </p>
          <div className="flex flex-col gap-3 sm:flex-row">
            {validSelection ? (
              <Button
                type="button"
                className="w-full sm:w-auto"
                onClick={() => showDemoAction(t('demo.actionUnavailable', { ns: 'common' }))}
              >
                {t('payments.start.continueCheckout')}
              </Button>
            ) : null}
            <Button asChild variant="secondary" className="w-full sm:w-auto">
              <AppLink href={safeReturnTo}>{t('payments.start.backToPricing')}</AppLink>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
