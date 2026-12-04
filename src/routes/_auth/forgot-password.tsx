import { createFileRoute } from '@tanstack/react-router'

import ForgotPasswordPage from '@/features/auth/forgot-password/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateAuthRedirectSearch } from '@/lib/auth-redirect'

export const Route = createFileRoute('/_auth/forgot-password')({
  validateSearch: validateAuthRedirectSearch,
  head: ({ match }) => { const t = getRouteTranslator(match.context.locale, 'auth'); return getRouteSeo({ index: false, title: t('seo.forgotPassword.title'), description: t('seo.forgotPassword.description'), publicHref: '/forgot-password', locale: match.context.locale }) },
  component: ForgotPasswordRoute,
})

function ForgotPasswordRoute() {
  const { redirect } = Route.useSearch()

  return <ForgotPasswordPage redirect={redirect} />
}
