import { createFileRoute } from '@tanstack/react-router'

import ResetPasswordPage from '@/features/auth/reset-password/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/_auth/reset-password')({
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'auth')
    return getRouteSeo({
      index: false,
      title: t('seo.resetPassword.title'),
      description: t('seo.resetPassword.description'),
      publicHref: '/reset-password',
      locale: match.context.locale,
    })
  },
  component: ResetPasswordPage,
})
