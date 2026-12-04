import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRouteWithContext,
  redirect,
} from '@tanstack/react-router'
import * as React from 'react'
import { I18nextProvider } from 'react-i18next'

import { AnalyticsHost } from '@/components/analytics-host'
import { DevelopmentTools } from '@/components/development-tools'
import { NavigationPendingIndicator } from '@/components/navigation-pending-indicator'
import { PageScrollRestoration } from '@/components/page-scroll-restoration'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/sonner'
import { GlobalThemeConfigProvider } from '@/contexts/global-theme-config-context'
import { ServerPreferencesProvider } from '@/contexts/server-preferences-context'
import { SidebarConfigProvider } from '@/contexts/sidebar-context'
import { inter } from '@/lib/fonts'
import { BRAND_NAME } from '@/lib/brand'
import { createPreferenceMigrationScript } from '@/lib/cookie-preference'
import { createThemeInitScript } from '@/lib/customizer-state'
import { createI18nInstance } from '@/i18n/instance'
import { getHtmlLanguage, type SupportedLocale } from '@/i18n/locales'
import {
  getCanonicalEnglishAliasHref,
  getLocaleFromPublicHref,
} from '@/i18n/public-url'
import { getRouteTranslator } from '@/i18n/seo'
import NotFound from '@/features/system/not-found'
import { DEMO_SESSION } from '@/data/demo-data'
import { getUIPreferences } from '@/server/preferences'
import appCss from '@/styles.css?url'

const PREFERENCE_MIGRATION_SCRIPT = createPreferenceMigrationScript()
const SCROLL_RESTORATION_INIT_SCRIPT = "history.scrollRestoration='manual'"
const SCROLL_RESTORE_SCRIPT = `(function(){var n=performance.getEntriesByType('navigation')[0];if(!n||n.type!=='reload'||location.hash)return;var s=window.history.state?.__tanshipPageScroll;if(!s||s.pathname!==location.pathname||typeof s.scrollY!=='number'||!Number.isFinite(s.scrollY)||s.scrollY<=0)return;var y=s.scrollY,f=0,a=true,e=['wheel','touchstart','pointerdown','keydown'];function x(){if(!a)return;a=false;e.forEach(function(t){window.removeEventListener(t,x)})}e.forEach(function(t){window.addEventListener(t,x,{passive:true})});function r(){if(!a)return;if(s.pathname!==location.pathname||location.hash){x();return}var m=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);window.scrollTo({top:Math.min(y,m),left:0,behavior:'instant'});if(m>=y||f>=120){x();return}f+=1;window.requestAnimationFrame(r)}r()})();`

type RouterContext = {
  locale: SupportedLocale
}

const getInitialSession = async () => {
  const preferences = await getUIPreferences()
  return { session: DEMO_SESSION, preferences }
}

export const Route = createRootRouteWithContext<RouterContext>()({
  beforeLoad: ({ location }) => {
    const canonicalHref = getCanonicalEnglishAliasHref(location.publicHref)

    if (canonicalHref) {
      throw redirect({ href: canonicalHref, statusCode: 308, replace: true })
    }

    return {
      locale: getLocaleFromPublicHref(location.publicHref),
    }
  },
  loader: getInitialSession,
  staleTime: Infinity,
  head: ({ match }) => {
    const t = getRouteTranslator(match.context.locale, 'common')
    return {
      meta: [
      { charSet: 'utf-8' },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: `${t('seo.title')} | ${BRAND_NAME}`,
      },
      {
        name: 'description',
        content: t('seo.description'),
      },
      ],
      links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', type: 'image/png', sizes: '16x16', href: '/icons/favicon-16x16.png' },
      { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/icons/favicon-32x32.png' },
      { rel: 'icon', href: '/favicon.ico' },
      { rel: 'apple-touch-icon', sizes: '180x180', href: '/icons/apple-touch-icon.png' },
      ],
    }
  },
  notFoundComponent: NotFound,
  component: RootComponent,
})

function RootComponent() {
  const { locale } = Route.useRouteContext()
  const { preferences, session } = Route.useLoaderData()
  const i18n = React.useMemo(() => createI18nInstance(locale), [locale])

  return (
    <html lang={getHtmlLanguage(locale)} className={`${inter.variable} antialiased`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SCROLL_RESTORATION_INIT_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: PREFERENCE_MIGRATION_SCRIPT }} />
        <script dangerouslySetInnerHTML={{ __html: createThemeInitScript(preferences.theme || 'light') }} />
        {session?.user?.profileAvatarUrl ? (
          <link rel="preload" as="image" href={session.user.profileAvatarUrl} />
        ) : null}
        <HeadContent />
      </head>
      <body className={inter.className}>
        <ThemeProvider defaultTheme={preferences.theme || "light"} storageKey="TANSHIP-ui-theme">
          <I18nextProvider i18n={i18n}>
            <ServerPreferencesProvider value={preferences}>
              <GlobalThemeConfigProvider>
                <SidebarConfigProvider initialConfig={preferences.dashboardLayoutConfig}>
                  <Outlet />
                  <NavigationPendingIndicator />
                  <AnalyticsHost />
                  <PageScrollRestoration />
                  <Toaster />
                </SidebarConfigProvider>
              </GlobalThemeConfigProvider>
            </ServerPreferencesProvider>
          </I18nextProvider>
        </ThemeProvider>
        <DevelopmentTools />
        <Scripts />
        <script dangerouslySetInnerHTML={{ __html: SCROLL_RESTORE_SCRIPT }} />
      </body>
    </html>
  )
}
