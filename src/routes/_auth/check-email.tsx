import { createFileRoute } from '@tanstack/react-router'

import type { CheckEmailMode } from '@/lib/auth-redirect'
import { validateAuthRedirectSearch } from '@/lib/auth-redirect'
import CheckEmailPage from '@/features/auth/check-email/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/_auth/check-email')({
  validateSearch: (search: Record<string, unknown>) => ({
    mode: search.mode === 'reset-password' ? 'reset-password' : 'verify-email',
    ...validateAuthRedirectSearch(search),
  }),
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'auth')
    return getRouteSeo({
      index: false,
      title: t('seo.checkEmail.title'),
      description: t('seo.checkEmail.description'),
      publicHref: '/check-email',
      locale: match.context.locale,
    })
  },
  component: CheckEmailRoute,
})

function CheckEmailRoute() {
  const { mode, redirect } = Route.useSearch()

  return <CheckEmailPage mode={mode as CheckEmailMode} redirect={redirect} />
}
