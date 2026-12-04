import { useAuthSession } from '@/hooks/use-auth-session'
import type { SupportedLocale } from '@/i18n/locales'
import { Route as RootRoute } from '@/routes/__root'

type SessionUser = NonNullable<ReturnType<typeof useAuthSession>['data']>['user']

export function deriveCurrentUser(user: SessionUser, locale: SupportedLocale) {
  const firstName = user.firstName?.trim()
  const lastName = user.lastName?.trim()
  const structuredName =
    firstName && lastName
      ? locale === 'zh'
        ? `${lastName} ${firstName}`
        : `${firstName} ${lastName}`
      : null

  return {
    ...user,
    displayName: structuredName ?? (user.name.trim() || user.email),
    displayImage: user.profileAvatarUrl ?? user.image ?? null,
  }
}

export function useCurrentUser() {
  const session = useAuthSession()
  const { locale } = RootRoute.useRouteContext()

  return {
    ...session,
    user: session.data
      ? deriveCurrentUser(session.data.user, locale)
      : null,
  }
}
