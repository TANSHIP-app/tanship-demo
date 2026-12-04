import * as React from 'react'

import { GlobalThemeConfigContext } from '@/contexts/global-theme-config-context'

export function useGlobalThemeConfig() {
  const context = React.useContext(GlobalThemeConfigContext)

  if (!context) {
    throw new Error(
      'useGlobalThemeConfig must be used within a GlobalThemeConfigProvider',
    )
  }

  return context
}
