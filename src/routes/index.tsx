import { createFileRoute } from '@tanstack/react-router'

import { LandingPageContent } from '@/features/landing/landing-page-content'
import { getHomeRouteSeo } from '@/lib/homepage-seo'

export const Route = createFileRoute('/')({
  head: ({ match }) => {
    return getHomeRouteSeo(match.context.locale)
  },
  component: HomeRoute,
})

function HomeRoute() {
  return <LandingPageContent />
}
