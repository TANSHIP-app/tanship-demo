import { useTranslation } from 'react-i18next'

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

type AuthErrorReason = 'social' | 'generic'

export default function AuthErrorPage({
  reason,
  redirect,
}: {
  reason: AuthErrorReason
  redirect?: string | null
}) {
  const { t, i18n } = useTranslation('auth')
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const signInHref = buildAuthPageHref('/sign-in', locale, redirect)

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
          {t('authError.title')}
        </CardTitle>
        <CardDescription className={typographyVariants({ role: 'supporting' })}>
          {reason === 'social' ? t('authError.socialDescription') : t('authError.genericDescription')}
        </CardDescription>
      </CardHeader>
      <CardContent
        className={typographyVariants({
          role: 'supporting',
          className: 'grid gap-4 text-center text-foreground',
        })}
      >
        <AppLink
          href={signInHref}
          className="underline underline-offset-4"
        >
          {t('authError.backToSignIn')}
        </AppLink>
      </CardContent>
    </Card>
  )
}
