"use client"

import { useRouterState } from '@tanstack/react-router'
import { useEffect, useLayoutEffect, useRef } from 'react'

const SCROLL_STATE_KEY = '__tanshipPageScroll'

type ScrollHistoryState = {
  [SCROLL_STATE_KEY]?: {
    pathname: string
    scrollY: number
  }
}

export function PageScrollRestoration() {
  const locationHref = useRouterState({
    select: (state) => state.location.href,
  })
  const previousPathname = useRef<string | null>(null)

  useEffect(() => {
    const saveScrollPosition = () => {
      const state = (window.history.state ?? {}) as ScrollHistoryState
      window.history.replaceState(
        {
          ...state,
          [SCROLL_STATE_KEY]: {
            pathname: window.location.pathname,
            scrollY: Math.round(window.scrollY),
          },
        },
        '',
      )
    }

    window.addEventListener('beforeunload', saveScrollPosition)
    window.addEventListener('pagehide', saveScrollPosition)
    return () => {
      window.removeEventListener('beforeunload', saveScrollPosition)
      window.removeEventListener('pagehide', saveScrollPosition)
    }
  }, [])

  useLayoutEffect(() => {
    const pathname = window.location.pathname
    const previous = previousPathname.current
    previousPathname.current = pathname

    const hash = window.location.hash.slice(1)
    if (hash) {
      document.getElementById(hash)?.scrollIntoView()
      return
    }

    if (previous !== null && previous !== pathname) {
      window.scrollTo({
        top: 0,
        left: 0,
        behavior: 'instant',
      })
    }
  }, [locationHref])

  return null
}
