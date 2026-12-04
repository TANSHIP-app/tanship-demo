import { createFileRoute } from '@tanstack/react-router'

import AuthErrorPage from '@/features/auth/auth-error/page'
import { validateAuthRedirectSearch } from '@/lib/auth-redirect'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/_auth/auth-error')({
  validateSearch: (search: Record<string, unknown>) => ({
    reason: search.reason === 'social' ? 'social' : 'generic',
    ...validateAuthRedirectSearch(search),
  }),
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'auth')
    return getRouteSeo({
      index: false,
      title: t('seo.authError.title'),
      description: t('seo.authError.description'),
      publicHref: '/auth-error',
      locale: match.context.locale,
    })
  },
  component: AuthErrorRoute,
})

function AuthErrorRoute() {
  const { reason, redirect } = Route.useSearch()

  return <AuthErrorPage reason={reason as 'social' | 'generic'} redirect={redirect} />
}
