"use client"

import { useTranslation } from 'react-i18next'

import { AppLink } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { localizePublicHref } from '@/i18n/public-url'
import { getLocaleFromLanguage } from '@/lib/auth-redirect'
import { showDemoAction } from '@/lib/demo-action'
import { normalizePaymentReturnTo } from '@/lib/payment-navigation'
import { typographyVariants } from '@/lib/typography'

export function SubscriptionRecoveryPage({
  subscriptionId,
  returnTo,
  paymentMethodUpdated: _paymentMethodUpdated,
  onNavigate: _onNavigate,
}: {
  subscriptionId: string | null
  returnTo?: string | null
  paymentMethodUpdated?: '1' | null
  onNavigate?: (href: string) => void
}) {
  const { t, i18n } = useTranslation('landing')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const safeReturnTo = normalizePaymentReturnTo(returnTo, localizePublicHref('/#pricing', locale))

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle role="heading" aria-level={1} className={typographyVariants({ role: 'surfaceTitle' })}>
            {t('payments.recovery.errorTitle')}
          </CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>
            {subscriptionId
              ? t('demo.actionUnavailable', { ns: 'common' })
              : t('payments.recovery.invalidDescription')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          {subscriptionId ? (
            <Button type="button" onClick={() => showDemoAction(t('demo.actionUnavailable', { ns: 'common' }))}>
              {t('payments.recovery.retry')}
            </Button>
          ) : null}
          <Button asChild variant="secondary"><AppLink href={safeReturnTo}>{t('payments.recovery.backToPricing')}</AppLink></Button>
        </CardContent>
      </Card>
    </div>
  )
}
