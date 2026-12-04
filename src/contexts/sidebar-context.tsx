"use client"

import * as React from "react"
import { setPreferenceCookie } from "@/lib/cookie-preference"
import {
  DEFAULT_DASHBOARD_LAYOUT_CONFIG,
  writeDashboardLayoutConfig,
    type DashboardLayoutConfig,
} from "@/lib/customizer-state"

export interface SidebarConfig {
  variant: "sidebar" | "floating" | "inset"
  collapsible: "offcanvas" | "icon"
  side: "left" | "right"
}

export interface SidebarContextValue {
  config: SidebarConfig
  updateConfig: (config: Partial<SidebarConfig>) => void
}

export const SidebarContext = React.createContext<SidebarContextValue | null>(null)

export function SidebarConfigProvider({
  children,
  initialConfig,
}: {
  children: React.ReactNode
  initialConfig?: DashboardLayoutConfig | null
}) {
  const [config, setConfig] = React.useState<SidebarConfig>(
    initialConfig ?? DEFAULT_DASHBOARD_LAYOUT_CONFIG,
  )

  React.useEffect(() => {
    if (initialConfig) {
      writeDashboardLayoutConfig(initialConfig, window.localStorage)
    }
  }, [initialConfig])

  const updateConfig = React.useCallback((newConfig: Partial<SidebarConfig>) => {
    setConfig(prev => {
      const next = { ...prev, ...newConfig }
      writeDashboardLayoutConfig(next, window.localStorage)
      setPreferenceCookie("dashboard-layout-config", JSON.stringify(next))
      return next
    })
  }, [])

  return (
    <SidebarContext.Provider value={{ config, updateConfig }}>
      {children}
    </SidebarContext.Provider>
  )
}

export function useSidebarConfig() {
  const context = React.useContext(SidebarContext)
  if (!context) {
    throw new Error("useSidebarConfig must be used within a SidebarConfigProvider")
  }
  return context
}
