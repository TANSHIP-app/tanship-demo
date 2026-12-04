import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'

import { AppLink } from '@/components/app-link'
import { Logo } from '@/components/logo'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { localizePublicHref } from '@/i18n/public-url'
import { getSupportedLocale } from '@/i18n/format'
import { typographyVariants } from '@/lib/typography'

export function NewsletterPageCard({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children?: ReactNode
}) {
  const { t, i18n } = useTranslation('newsletter')
  const locale = getSupportedLocale(i18n.resolvedLanguage)

  return (
    <main className="flex min-h-svh items-center justify-center bg-muted px-4 py-10 sm:px-6">
      <div className="flex w-full max-w-lg flex-col gap-6">
        <AppLink
          href={localizePublicHref('/', locale)}
          className="flex items-center gap-2 self-center"
          aria-label={t('pages.backHome')}
        >
          <Logo size={40} />
          <span className="font-black text-lg">TANSHIP Demo</span>
        </AppLink>
        <Card aria-live="polite" className="w-full">
          <CardHeader className="text-center">
            <CardTitle
              role="heading"
              aria-level={1}
              className={typographyVariants({ role: 'surfaceTitle' })}
            >
              {title}
            </CardTitle>
            <CardDescription className={typographyVariants({ role: 'supporting' })}>
              {description}
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-col items-center gap-4 text-center">
            {children}
          </CardContent>
        </Card>
      </div>
    </main>
  )
}
