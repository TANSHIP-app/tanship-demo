import { createFileRoute } from '@tanstack/react-router'

import DashboardPage from '@/features/dashboard/page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/dashboard')({
  head: ({ match }) => { const t = getRouteTranslator(match.context.locale, 'dashboard'); return getRouteSeo({ index: false, title: t('seo.title'), description: t('seo.description'), publicHref: '/dashboard', locale: match.context.locale }) },
  component: DashboardPage,
})
