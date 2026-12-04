import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { parsePreferenceCookies } from "@/lib/cookie-preference"
import {
  isDashboardLayoutConfig,
  type DashboardLayoutConfig,
} from "@/lib/customizer-state"

const THEME_VALUES = ["light", "dark", "system"] as const

export type UIPreferences = {
  theme: "light" | "dark" | "system" | null
  sidebarState: boolean | null
  dashboardLayoutConfig: DashboardLayoutConfig | null
}

function parseBoolean(value: string | undefined): boolean | null {
  return value === "true" ? true : value === "false" ? false : null
}

function tryParseJSON(raw: string | undefined): unknown {
  if (!raw) return null
  try {
    return JSON.parse(raw)
  } catch {
    return null
  }
}

export function parseUIPreferences(cookieHeader: string | null): UIPreferences {
  const cookies = parsePreferenceCookies(cookieHeader)
  const themeCookie = cookies["theme"]
  const dashboardLayoutConfig = tryParseJSON(cookies["dashboard-layout-config"])

  return {
    theme: THEME_VALUES.includes(themeCookie as (typeof THEME_VALUES)[number])
      ? (themeCookie as "light" | "dark" | "system")
      : null,
    sidebarState: parseBoolean(cookies["sidebar_state"]),
    dashboardLayoutConfig: isDashboardLayoutConfig(dashboardLayoutConfig)
      ? dashboardLayoutConfig
      : null,
  }
}

export const getUIPreferences = createServerFn({ method: "GET" }).handler(
  (): UIPreferences => {
    const headers = getRequestHeaders()
    return parseUIPreferences(headers.get("Cookie"))
  },
)
