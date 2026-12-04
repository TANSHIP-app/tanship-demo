"use client"

import { useTranslation } from 'react-i18next'

import { AppLink } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { localizePublicHref } from '@/i18n/public-url'
import { getLocaleFromLanguage } from '@/lib/auth-redirect'
import { normalizePaymentReturnTo } from '@/lib/payment-navigation'
import { typographyVariants } from '@/lib/typography'

export function CheckoutStatusPage({
  kind,
  returnTo,
}: {
  kind: 'success' | 'cancel'
  returnTo?: string | null
}) {
  const { t, i18n } = useTranslation('landing')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const fallbackReturnTo = localizePublicHref('/#pricing', locale)
  const safeReturnTo = normalizePaymentReturnTo(returnTo, fallbackReturnTo)

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-8rem)] max-w-2xl items-center px-4 py-16 sm:px-6 lg:px-8">
      <Card className="w-full">
        <CardHeader>
          <CardTitle
            role="heading"
            aria-level={1}
            className={typographyVariants({ role: 'surfaceTitle' })}
          >
            {kind === 'success'
              ? t('payments.success.title')
              : t('payments.cancel.title')}
          </CardTitle>
          <CardDescription
            className={typographyVariants({ role: 'supporting' })}
          >
            {kind === 'success'
              ? t('payments.success.description')
              : t('payments.cancel.description')}
          </CardDescription>
        </CardHeader>
        <CardContent className="flex flex-col gap-4">
          <p className={typographyVariants({ role: 'supporting' })}>
            {kind === 'success'
              ? t('payments.success.helper')
              : t('payments.cancel.helper')}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button asChild>
              <AppLink href={safeReturnTo}>
                {kind === 'success'
                  ? t('payments.success.backToSite')
                  : t('payments.cancel.backToPricing')}
              </AppLink>
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
