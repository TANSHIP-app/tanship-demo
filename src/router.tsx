import { createRouter as createTanStackRouter } from '@tanstack/react-router'
import { defaultLocale } from '@/i18n/locales'
import { createLocaleRewrite } from '@/i18n/router-rewrite'
import { routeTree } from './routeTree.gen'

export function getRouter() {
  const router = createTanStackRouter({
    routeTree,
    scrollRestoration: () => false,
    defaultPreload: 'intent',
    defaultPreloadStaleTime: 30_000,
    defaultStaleTime: 30_000,
    context: {
      locale: defaultLocale,
    },
    rewrite: createLocaleRewrite(),
  })

  return router
}

declare module '@tanstack/react-router' {
  interface Register {
    router: ReturnType<typeof getRouter>
  }
}
