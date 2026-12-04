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

export function PayPalCapturePage({
  orderId: _orderId,
  providerOrderId: _providerOrderId,
  returnTo,
  onNavigate: _onNavigate,
}: {
  orderId: string | null
  providerOrderId: string | null
  returnTo?: string | null
  onNavigate?: (href: string) => void
}) {
  const { t, i18n } = useTranslation('landing')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const safeReturnTo = normalizePaymentReturnTo(returnTo, localizePublicHref('/#pricing', locale))

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle role="heading" aria-level={1} className={typographyVariants({ role: 'surfaceTitle' })}>{t('payments.paypalCapture.title')}</CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>{t('demo.actionUnavailable', { ns: 'common' })}</CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-3 sm:flex-row">
          <Button type="button" onClick={() => showDemoAction(t('demo.actionUnavailable', { ns: 'common' }))}>{t('payments.paypalCapture.retry')}</Button>
          <Button asChild variant="secondary"><AppLink href={safeReturnTo}>{t('payments.paypalCapture.backToPricing')}</AppLink></Button>
        </CardContent>
      </Card>
    </div>
  )
}
