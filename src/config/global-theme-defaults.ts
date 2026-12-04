export type ThemeMode = 'dark' | 'light' | 'system'

export const DEFAULT_GLOBAL_THEME_SELECTION = {
  themeMode: 'light',
  selectedTheme: 'vintage-paper',
  selectedRadius: '1rem',
} as const satisfies {
  themeMode: ThemeMode
  selectedTheme: string
  selectedRadius: string
}
