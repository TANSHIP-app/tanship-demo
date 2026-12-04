"use client"

import * as React from 'react'

import { useTheme } from '@/hooks/use-theme'
import {
  DEFAULT_GLOBAL_THEME_CONFIG,
  type GlobalThemeConfig,
  applyGlobalThemeConfig,
  createRandomGlobalThemeConfig,
  readGlobalThemeConfig,
  writeGlobalThemeConfig,
} from '@/lib/customizer-state'

interface GlobalThemeConfigContextValue {
  config: GlobalThemeConfig
  updateConfig: (updater: Partial<GlobalThemeConfig> | ((prev: GlobalThemeConfig) => GlobalThemeConfig)) => void
  resetConfig: () => void
  randomizeConfig: () => void
}

export const GlobalThemeConfigContext =
  React.createContext<GlobalThemeConfigContextValue | null>(null)

export function GlobalThemeConfigProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const [config, setConfig] = React.useState<GlobalThemeConfig>(() =>
    typeof window === 'undefined'
      ? DEFAULT_GLOBAL_THEME_CONFIG
      : readGlobalThemeConfig(window.localStorage),
  )

  const updateConfig = React.useCallback(
    (
      updater:
        | Partial<GlobalThemeConfig>
        | ((prev: GlobalThemeConfig) => GlobalThemeConfig),
    ) => {
      setConfig((prev) => {
        const next =
          typeof updater === 'function'
            ? updater(prev)
            : {
                ...prev,
                ...updater,
              }

        writeGlobalThemeConfig(next, window.localStorage)
        return next
      })
    },
    [],
  )

  const resetConfig = React.useCallback(() => {
    setTheme(DEFAULT_GLOBAL_THEME_CONFIG.themeMode)
    updateConfig(DEFAULT_GLOBAL_THEME_CONFIG)
  }, [setTheme, updateConfig])

  const randomizeConfig = React.useCallback(() => {
    const nextConfig = createRandomGlobalThemeConfig()
    setTheme(nextConfig.themeMode)
    updateConfig(nextConfig)
  }, [setTheme, updateConfig])

  React.useEffect(() => {
    setConfig((prev) => {
      if (prev.themeMode === theme) {
        return prev
      }

      const next = {
        ...prev,
        themeMode: theme,
      }

      writeGlobalThemeConfig(next, window.localStorage)
      return next
    })
  }, [theme])

  React.useEffect(() => {
    applyGlobalThemeConfig(config, resolvedTheme === 'dark', document)
  }, [config, resolvedTheme])

  return (
    <GlobalThemeConfigContext.Provider
      value={{ config, updateConfig, resetConfig, randomizeConfig }}
    >
      {children}
    </GlobalThemeConfigContext.Provider>
  )
}
