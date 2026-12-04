import * as React from "react"
import type { UIPreferences } from "@/server/preferences"

const ServerPreferencesContext = React.createContext<UIPreferences>(
  {} as UIPreferences,
)

export function ServerPreferencesProvider({
  children,
  value,
}: {
  children: React.ReactNode
  value: UIPreferences
}) {
  return (
    <ServerPreferencesContext.Provider value={value}>
      {children}
    </ServerPreferencesContext.Provider>
  )
}

export function useServerPreferences() {
  return React.useContext(ServerPreferencesContext)
}
