import { useTranslation } from 'react-i18next'

import type { CheckEmailMode } from '@/lib/auth-redirect'
import { buildAuthPageHref, getLocaleFromLanguage } from '@/lib/auth-redirect'
import { typographyVariants } from '@/lib/typography'
import { AppLink } from '@/components/app-link'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'

export default function CheckEmailPage({
  mode,
  redirect,
}: {
  mode: CheckEmailMode
  redirect?: string | null
}) {
  const { t, i18n } = useTranslation('auth')
  const isReset = mode === 'reset-password'
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const signInHref = buildAuthPageHref('/sign-in', locale, redirect)

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
          {isReset ? t('checkEmail.resetTitle') : t('checkEmail.verifyTitle')}
        </CardTitle>
        <CardDescription className={typographyVariants({ role: 'supporting' })}>
          {isReset ? t('checkEmail.resetDescription') : t('checkEmail.verifyDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent
        className={typographyVariants({
          role: 'supporting',
          className: 'grid gap-4 text-center text-foreground',
        })}
      >
        <p className={typographyVariants({ role: 'supporting' })}>
          {isReset ? t('checkEmail.resetHint') : t('checkEmail.verifyHint')}
        </p>
        <AppLink
          href={signInHref}
          className="underline underline-offset-4"
        >
          {t('checkEmail.backToSignIn')}
        </AppLink>
      </CardContent>
    </Card>
  )
}
