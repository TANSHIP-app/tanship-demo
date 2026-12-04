"use client"

import { useEffect } from 'react'
import { useLocation } from '@tanstack/react-router'

import { clientEnv } from '@/env/client'

export const GOOGLE_ANALYTICS_SCRIPT_ID = 'google-analytics'
export const MICROSOFT_CLARITY_SCRIPT_ID = 'microsoft-clarity'

type ScriptLoader = (id: string, src: string) => Promise<void>
type GoogleAnalyticsEvent = [command: string, target: unknown, parameters?: Record<string, unknown>]
type ClarityCommand = 'consent' | 'consentv2'

interface AnalyticsWindow extends Window {
  dataLayer?: IArguments[]
  gtag?: (...args: GoogleAnalyticsEvent) => void
  clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] }
}

export interface AnalyticsHostProps {
  isProduction?: boolean
  loadGoogleAnalyticsScript?: ScriptLoader
  loadMicrosoftClarityScript?: ScriptLoader
}

const PUBLIC_ANALYTICS_EXACT_PATHS = new Set([
  '/',
  '/about',
  '/blog',
  '/privacy',
])

const GOOGLE_ANALYTICS_TITLE_SYNC_TIMEOUT_MS = 1000
const ANALYTICS_DEBUG_BUFFER_LIMIT = 50

let googleAnalyticsInitialization: Promise<void> | undefined
let clarityInitialization: Promise<void> | undefined
let lastTrackedGoogleAnalyticsPageTitle: string | undefined
let lastTrackedGoogleAnalyticsEventKey: string | undefined
let activePublicAnalyticsPagePath: string | undefined
let googleAnalyticsNavigationSequence = 0
let pendingGoogleAnalyticsPageViewTask: {
  navigationId: number
  cancel: () => void
} | undefined
let analyticsDebugBuffer: Array<{
  type: 'schedule' | 'cancel' | 'title_changed' | 'send' | 'skip_duplicate'
  navigationId?: number
  pagePath: string
  pageTitle: string
}> = []

export function resetAnalyticsStateForTesting() {
  pendingGoogleAnalyticsPageViewTask?.cancel()
  googleAnalyticsInitialization = undefined
  clarityInitialization = undefined
  lastTrackedGoogleAnalyticsPageTitle = undefined
  lastTrackedGoogleAnalyticsEventKey = undefined
  activePublicAnalyticsPagePath = undefined
  googleAnalyticsNavigationSequence = 0
  pendingGoogleAnalyticsPageViewTask = undefined
  analyticsDebugBuffer = []
}

function getWindow() {
  return window as unknown as AnalyticsWindow &
    Record<string, boolean | undefined>
}

function trimValue(value: string | undefined) {
  return value?.trim() ?? ''
}

function shouldRecordAnalyticsDebug() {
  return import.meta.env.DEV || import.meta.env.MODE === 'test'
}

function recordAnalyticsDebug(entry: {
  type: 'schedule' | 'cancel' | 'title_changed' | 'send' | 'skip_duplicate'
  navigationId?: number
  pagePath: string
  pageTitle: string
}) {
  if (!shouldRecordAnalyticsDebug()) return

  analyticsDebugBuffer.push(entry)
  if (analyticsDebugBuffer.length > ANALYTICS_DEBUG_BUFFER_LIMIT) {
    analyticsDebugBuffer = analyticsDebugBuffer.slice(-ANALYTICS_DEBUG_BUFFER_LIMIT)
  }
}

export function getAnalyticsDebugBufferForTesting() {
  return [...analyticsDebugBuffer]
}

function createScriptLoader(documentRef: Document): ScriptLoader {
  return (id, src) =>
    new Promise((resolve, reject) => {
      const existingScript = documentRef.getElementById(id) as HTMLScriptElement | null
      if (existingScript?.dataset.loaded === 'true') {
        resolve()
        return
      }

      const script = existingScript ?? documentRef.createElement('script')
      script.id = id
      script.async = true
      script.src = src

      const handleLoad = () => {
        script.dataset.loaded = 'true'
        script.removeEventListener('load', handleLoad)
        script.removeEventListener('error', handleError)
        resolve()
      }
      const handleError = () => {
        script.removeEventListener('load', handleLoad)
        script.removeEventListener('error', handleError)
        if (!existingScript) script.remove()
        reject(new Error(`Failed to load ${src}`))
      }

      script.addEventListener('load', handleLoad)
      script.addEventListener('error', handleError)

      if (!existingScript) {
        documentRef.head.appendChild(script)
      }
    })
}

function normalizePublicAnalyticsPath(pathname: string) {
  if (/^\/zh$/i.test(pathname)) return '/'
  if (/^\/zh\//i.test(pathname)) return pathname.slice(3) || '/'
  return pathname
}

export function isPublicAnalyticsPath(pathname: string) {
  const normalizedPath = normalizePublicAnalyticsPath(pathname)
  return PUBLIC_ANALYTICS_EXACT_PATHS.has(normalizedPath)
}

export function setGoogleAnalyticsEnabled(
  measurementId: string,
  enabled: boolean,
) {
  getWindow()[`ga-disable-${measurementId}`] = !enabled
}

function getCurrentGoogleAnalyticsPagePath() {
  return `${window.location.pathname}${window.location.search}${window.location.hash}`
}

function getCurrentGoogleAnalyticsEventKey(pagePath: string, pageTitle: string) {
  return `${pagePath}::${pageTitle}`
}

function cancelPendingGoogleAnalyticsPageViewTask() {
  pendingGoogleAnalyticsPageViewTask?.cancel()
  pendingGoogleAnalyticsPageViewTask = undefined
}

export function setMicrosoftClarityConsent(enabled: boolean) {
  const clarity = getWindow().clarity
  if (!clarity) return

  clarity('consentv2' satisfies ClarityCommand, {
    ad_Storage: 'denied',
    analytics_Storage: enabled ? 'granted' : 'denied',
  })

  if (!enabled) {
    clarity('consent' satisfies ClarityCommand, false)
  }
}

export async function initializeGoogleAnalytics({
  measurementId,
  isProduction,
  loadScript = createScriptLoader(document),
}: {
  measurementId: string
  isProduction: boolean
  loadScript?: ScriptLoader
}) {
  if (!isProduction || !measurementId) return

  const measurementKey = trimValue(measurementId)
  const analyticsWindow = getWindow()
  analyticsWindow.dataLayer ??= []
  analyticsWindow.gtag ??= function googleTag() {
    analyticsWindow.dataLayer?.push(arguments)
  }

  if (!googleAnalyticsInitialization) {
    analyticsWindow.gtag('js', new Date() as unknown)
    analyticsWindow.gtag('config', measurementKey, {
      send_page_view: false,
    })
    googleAnalyticsInitialization = loadScript(
      GOOGLE_ANALYTICS_SCRIPT_ID,
      `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementKey)}`,
    )
      .catch((error) => {
        googleAnalyticsInitialization = undefined
        throw error
      })
  }

  await googleAnalyticsInitialization
}

export function trackGoogleAnalyticsPageView(
  measurementId: string,
  pageTitle = document.title,
  navigationId?: number,
) {
  const analyticsWindow = getWindow()
  const pagePath = getCurrentGoogleAnalyticsPagePath()
  const eventKey = getCurrentGoogleAnalyticsEventKey(pagePath, pageTitle)

  if (lastTrackedGoogleAnalyticsEventKey === eventKey) {
    recordAnalyticsDebug({
      type: 'skip_duplicate',
      navigationId,
      pagePath,
      pageTitle,
    })
    return false
  }

  setGoogleAnalyticsEnabled(measurementId, true)
  analyticsWindow.gtag?.('event', 'page_view', {
    send_to: measurementId,
    page_title: pageTitle,
    page_location: window.location.href,
    page_path: pagePath,
  })
  lastTrackedGoogleAnalyticsPageTitle = pageTitle
  lastTrackedGoogleAnalyticsEventKey = eventKey
  recordAnalyticsDebug({
    type: 'send',
    navigationId,
    pagePath,
    pageTitle,
  })
  return true
}

export async function initializeMicrosoftClarity({
  projectId,
  isProduction,
  loadScript = createScriptLoader(document),
}: {
  projectId: string
  isProduction: boolean
  loadScript?: ScriptLoader
}) {
  if (!isProduction || !projectId) return

  const clarityWindow = getWindow()
  clarityWindow.clarity ??= ((...args: unknown[]) => {
    const queuedCalls = clarityWindow.clarity?.q ?? []
    clarityWindow.clarity!.q = queuedCalls
    queuedCalls.push(args)
  }) as AnalyticsWindow['clarity']

  if (!clarityInitialization) {
    clarityInitialization = loadScript(
      MICROSOFT_CLARITY_SCRIPT_ID,
      `https://www.clarity.ms/tag/${encodeURIComponent(trimValue(projectId))}`,
    ).catch((error) => {
      clarityInitialization = undefined
      throw error
    })
  }

  await clarityInitialization
}

function scheduleGoogleAnalyticsPageView({
  measurementId,
  baselineTitle,
  timeoutMs = GOOGLE_ANALYTICS_TITLE_SYNC_TIMEOUT_MS,
}: {
  measurementId: string
  baselineTitle: string
  timeoutMs?: number
}) {
  cancelPendingGoogleAnalyticsPageViewTask()

  const navigationId = ++googleAnalyticsNavigationSequence
  const targetPagePath = getCurrentGoogleAnalyticsPagePath()
  const targetPageLocation = window.location.href
  recordAnalyticsDebug({
    type: 'schedule',
    navigationId,
    pagePath: targetPagePath,
    pageTitle: document.title,
  })

  let settled = false
  let timeoutId: number | undefined
  let observer: MutationObserver | undefined

  const cleanup = () => {
    if (timeoutId !== undefined) {
      window.clearTimeout(timeoutId)
      timeoutId = undefined
    }
    observer?.disconnect()
    observer = undefined
    if (pendingGoogleAnalyticsPageViewTask?.navigationId === navigationId) {
      pendingGoogleAnalyticsPageViewTask = undefined
    }
  }

  const finalize = (didTitleChange: boolean) => {
    if (settled) return
    settled = true
    const isLatestNavigation =
      pendingGoogleAnalyticsPageViewTask?.navigationId === navigationId
    cleanup()

    if (!isLatestNavigation) return
    if (window.location.href !== targetPageLocation) return
    if (getCurrentGoogleAnalyticsPagePath() !== targetPagePath) return

    if (didTitleChange) {
      recordAnalyticsDebug({
        type: 'title_changed',
        navigationId,
        pagePath: targetPagePath,
        pageTitle: document.title,
      })
    }

    trackGoogleAnalyticsPageView(measurementId, document.title, navigationId)
  }

  const cancel = () => {
    if (settled) return
    settled = true
    recordAnalyticsDebug({
      type: 'cancel',
      navigationId,
      pagePath: targetPagePath,
      pageTitle: document.title,
    })
    cleanup()
  }

  pendingGoogleAnalyticsPageViewTask = { navigationId, cancel }

  if (document.title !== baselineTitle) {
    finalize(true)
    return
  }

  if (typeof MutationObserver !== 'undefined') {
    observer = new MutationObserver(() => {
      if (document.title !== baselineTitle) {
        finalize(true)
      }
    })
    observer.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    })
  }

  timeoutId = window.setTimeout(() => {
    finalize(false)
  }, timeoutMs)
}

export function AnalyticsHost({
  isProduction = import.meta.env.PROD,
  loadGoogleAnalyticsScript,
  loadMicrosoftClarityScript,
}: AnalyticsHostProps) {
  const pathname = useLocation({ select: (location) => location.pathname })

  const googleAnalyticsMeasurementId = trimValue(clientEnv.VITE_GA_MEASUREMENT_ID)
  const clarityProjectId = trimValue(clientEnv.VITE_CLARITY_PROJECT_ID)
  const hasAnyAnalyticsProvider = !!googleAnalyticsMeasurementId || !!clarityProjectId
  const isPublicPage = isPublicAnalyticsPath(pathname)
  const shouldLoadOnThisPage = isProduction && hasAnyAnalyticsProvider && isPublicPage

  useEffect(() => {
    let cancelled = false

    if (!shouldLoadOnThisPage) {
      activePublicAnalyticsPagePath = undefined
      cancelPendingGoogleAnalyticsPageViewTask()
      if (googleAnalyticsMeasurementId) {
        setGoogleAnalyticsEnabled(googleAnalyticsMeasurementId, false)
      }
      setMicrosoftClarityConsent(false)
      return () => {
        cancelled = true
      }
    }

    void (async () => {
      if (googleAnalyticsMeasurementId) {
        const currentPagePath = getCurrentGoogleAnalyticsPagePath()
        const previousPublicPagePath = activePublicAnalyticsPagePath
        const isSpaPublicPageChange =
          previousPublicPagePath !== undefined &&
          previousPublicPagePath !== currentPagePath
        activePublicAnalyticsPagePath = currentPagePath

        await initializeGoogleAnalytics({
          measurementId: googleAnalyticsMeasurementId,
          isProduction,
          loadScript: loadGoogleAnalyticsScript,
        })

        if (cancelled) return

        if (isSpaPublicPageChange) {
          scheduleGoogleAnalyticsPageView({
            measurementId: googleAnalyticsMeasurementId,
            baselineTitle: lastTrackedGoogleAnalyticsPageTitle ?? document.title,
          })
        } else {
          cancelPendingGoogleAnalyticsPageViewTask()
          trackGoogleAnalyticsPageView(googleAnalyticsMeasurementId, document.title)
        }
      }

      if (clarityProjectId) {
        await initializeMicrosoftClarity({
          projectId: clarityProjectId,
          isProduction,
          loadScript: loadMicrosoftClarityScript,
        })
        if (cancelled) return
        setMicrosoftClarityConsent(true)
      }
    })().catch(() => undefined)

    return () => {
      cancelled = true
      cancelPendingGoogleAnalyticsPageViewTask()
    }
  }, [
    clarityProjectId,
    googleAnalyticsMeasurementId,
    isProduction,
    loadGoogleAnalyticsScript,
    loadMicrosoftClarityScript,
    pathname,
    shouldLoadOnThisPage,
  ])

  return null
}
