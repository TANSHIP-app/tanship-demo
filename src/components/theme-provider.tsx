"use client"

import * as React from "react"
import { ThemeProviderContext } from "@/contexts/theme-context"
import { setPreferenceCookie } from "@/lib/cookie-preference"
import {
  GLOBAL_THEME_STORAGE_KEY,
  mergeGlobalThemeConfig,
  readGlobalThemeConfig,
  writeGlobalThemeConfig,
} from "@/lib/customizer-state"

type Theme = "dark" | "light" | "system"

type ThemeProviderProps = {
  children: React.ReactNode
  defaultTheme?: Theme
  storageKey?: string
}

function getSystemTheme(): "dark" | "light" {
  return typeof window !== "undefined" && window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light"
}

function subscribeToSystemTheme(onChange: () => void) {
  if (typeof window === "undefined") {
    return () => {}
  }

  const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)")
  mediaQuery.addEventListener("change", onChange)

  return () => mediaQuery.removeEventListener("change", onChange)
}

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "TANSHIP-ui-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setTheme] = React.useState<Theme>(defaultTheme)

  React.useLayoutEffect(() => {
    if (storageKey === GLOBAL_THEME_STORAGE_KEY) return

    try {
      const storedTheme = window.localStorage.getItem(storageKey)
      if (
        storedTheme === "light" ||
        storedTheme === "dark" ||
        storedTheme === "system"
      ) {
        setTheme(storedTheme)
      }
    } catch {
      // privacy mode
    }
  }, [storageKey])

  const systemTheme = React.useSyncExternalStore<"dark" | "light">(
    subscribeToSystemTheme,
    getSystemTheme,
    (): "light" => "light",
  )
  const resolvedTheme = theme === "system" ? systemTheme : theme

  React.useEffect(() => {
    if (typeof window === "undefined") return

    const root = window.document.documentElement

    root.classList.remove("light", "dark")

    root.classList.add(resolvedTheme)
    root.style.colorScheme = resolvedTheme
  }, [resolvedTheme])

  const value = {
    theme,
    resolvedTheme,
    setTheme: (theme: Theme) => {
      if (typeof window !== "undefined") {
        if (storageKey !== GLOBAL_THEME_STORAGE_KEY) {
          localStorage.setItem(storageKey, theme)
        } else {
          const currentConfig = readGlobalThemeConfig(window.localStorage)
          writeGlobalThemeConfig(
            mergeGlobalThemeConfig({
              ...currentConfig,
              themeMode: theme,
            }),
            window.localStorage,
          )
        }
        setPreferenceCookie("theme", theme)
      }
      setTheme(theme)
    },
  }

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  )
}
