import { createFileRoute } from '@tanstack/react-router'

import SignUpPage from '@/features/auth/sign-up/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateAuthRedirectSearch } from '@/lib/auth-redirect'

export const Route = createFileRoute('/_auth/sign-up')({
  validateSearch: validateAuthRedirectSearch,
  head: ({ match }) => { const t = getRouteTranslator(match.context.locale, 'auth'); return getRouteSeo({ index: false, title: t('seo.signUp.title'), description: t('seo.signUp.description'), publicHref: '/sign-up', locale: match.context.locale }) },
  component: SignUpRoute,
})

function SignUpRoute() {
  const { redirect } = Route.useSearch()

  return <SignUpPage showGoogleAuth redirect={redirect} />
}
