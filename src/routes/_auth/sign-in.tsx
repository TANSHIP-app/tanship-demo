import { createFileRoute } from '@tanstack/react-router'

import SignInPage from '@/features/auth/sign-in/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'
import { validateAuthRedirectSearch } from '@/lib/auth-redirect'

export const Route = createFileRoute('/_auth/sign-in')({
  validateSearch: validateAuthRedirectSearch,
  head: ({ match }) => { const t = getRouteTranslator(match.context.locale, 'auth'); return getRouteSeo({ index: false, title: t('seo.signIn.title'), description: t('seo.signIn.description'), publicHref: '/sign-in', locale: match.context.locale }) },
  component: SignInRoute,
})

function SignInRoute() {
  const { redirect } = Route.useSearch()

  return <SignInPage showGoogleAuth redirect={redirect} />
}
