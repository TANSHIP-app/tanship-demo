import { themePresets } from '@/utils/theme-presets'
import {
  DEFAULT_GLOBAL_THEME_SELECTION,
  type ThemeMode,
} from '@/config/global-theme-defaults'
import type { ImportedTheme } from '@/types/theme-customizer'
import { colorThemes } from '@/config/theme-data'
import { radiusOptions } from '@/config/theme-customizer-constants'

export { DEFAULT_GLOBAL_THEME_SELECTION }
export type { ThemeMode }

export interface GlobalThemeConfig {
  themeMode: ThemeMode
  selectedTheme: string
  selectedRadius: string
  importedTheme: ImportedTheme | null
  lightThemeStyles: Record<string, string>
  darkThemeStyles: Record<string, string>
  brandColorOverrides: Record<string, string>
}

export interface DashboardLayoutConfig {
  variant: 'sidebar' | 'floating' | 'inset'
  collapsible: 'offcanvas' | 'icon'
  side: 'left' | 'right'
}

export const GLOBAL_THEME_STORAGE_KEY = 'TANSHIP-ui-theme'
export const DASHBOARD_LAYOUT_STORAGE_KEY = 'dashboard-layout-config'

const RESETTABLE_THEME_VARS = [
  'background',
  'foreground',
  'card',
  'card-foreground',
  'popover',
  'popover-foreground',
  'primary',
  'primary-foreground',
  'secondary',
  'secondary-foreground',
  'muted',
  'muted-foreground',
  'accent',
  'accent-foreground',
  'destructive',
  'destructive-foreground',
  'border',
  'input',
  'ring',
  'radius',
  'chart-1',
  'chart-2',
  'chart-3',
  'chart-4',
  'chart-5',
  'sidebar',
  'sidebar-background',
  'sidebar-foreground',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-border',
  'sidebar-ring',
  'font-sans',
  'font-serif',
  'font-mono',
  'shadow-2xs',
  'shadow-xs',
  'shadow-sm',
  'shadow',
  'shadow-md',
  'shadow-lg',
  'shadow-xl',
  'shadow-2xl',
  'spacing',
  'tracking-normal',
  'card-header',
  'card-content',
  'card-footer',
  'muted-background',
  'accent-background',
  'destructive-background',
  'warning',
  'warning-foreground',
  'success',
  'success-foreground',
  'info',
  'info-foreground',
] as const

const defaultTheme = themePresets[DEFAULT_GLOBAL_THEME_SELECTION.selectedTheme]

export const DEFAULT_GLOBAL_THEME_CONFIG: GlobalThemeConfig = {
  ...DEFAULT_GLOBAL_THEME_SELECTION,
  importedTheme: null,
  lightThemeStyles: defaultTheme.styles.light,
  darkThemeStyles: defaultTheme.styles.dark,
  brandColorOverrides: {},
}

export const DEFAULT_DASHBOARD_LAYOUT_CONFIG: DashboardLayoutConfig = {
  variant: 'inset',
  collapsible: 'offcanvas',
  side: 'left',
}

const RANDOM_THEME_MODES: ThemeMode[] = ['light', 'dark', 'system']

const BUILT_IN_FONT_SANS = Object.fromEntries(
  Object.entries(themePresets).map(([themeName, preset]) => [
    themeName,
    {
      light: preset.styles.light['font-sans'] ?? null,
      dark: preset.styles.dark['font-sans'] ?? null,
    },
  ]),
) as Record<string, { light: string | null; dark: string | null }>

function synchronizeBuiltInFontSans(config: GlobalThemeConfig): GlobalThemeConfig {
  if (config.importedTheme) {
    return config
  }

  const presetFonts = BUILT_IN_FONT_SANS[config.selectedTheme]
  if (!presetFonts) {
    return config
  }

  const synchronizeMode = (
    styles: Record<string, string>,
    fontSans: string | null,
  ) => {
    const synchronizedStyles = { ...styles }

    if (fontSans) {
      synchronizedStyles['font-sans'] = fontSans
    } else {
      delete synchronizedStyles['font-sans']
    }

    return synchronizedStyles
  }

  return {
    ...config,
    lightThemeStyles: synchronizeMode(config.lightThemeStyles, presetFonts.light),
    darkThemeStyles: synchronizeMode(config.darkThemeStyles, presetFonts.dark),
  }
}

export function createRandomGlobalThemeConfig(
  random: () => number = Math.random,
): GlobalThemeConfig {
  const selectedTheme = colorThemes[Math.floor(random() * colorThemes.length)] ?? colorThemes[0]
  const selectedRadius = radiusOptions[Math.floor(random() * radiusOptions.length)] ?? radiusOptions[0]
  const themeMode = RANDOM_THEME_MODES[Math.floor(random() * RANDOM_THEME_MODES.length)] ?? 'light'

  return {
    ...DEFAULT_GLOBAL_THEME_CONFIG,
    themeMode,
    selectedTheme: selectedTheme.value,
    selectedRadius: selectedRadius.value,
    importedTheme: null,
    lightThemeStyles: selectedTheme.preset.styles.light,
    darkThemeStyles: selectedTheme.preset.styles.dark,
    brandColorOverrides: {},
  }
}

function isThemeMode(value: unknown): value is ThemeMode {
  return value === 'light' || value === 'dark' || value === 'system'
}

function isStringRecord(value: unknown): value is Record<string, string> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  return Object.values(value).every((entry) => typeof entry === 'string')
}

function isImportedTheme(value: unknown): value is ImportedTheme {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  const importedTheme = value as ImportedTheme
  return isStringRecord(importedTheme.light) && isStringRecord(importedTheme.dark)
}

export function isDashboardLayoutConfig(value: unknown): value is DashboardLayoutConfig {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return false
  }

  const config = value as DashboardLayoutConfig
  const keys = Object.keys(config)

  return (
    keys.length === 3 &&
    (config.variant === 'sidebar' || config.variant === 'floating' || config.variant === 'inset') &&
    (config.collapsible === 'offcanvas' ||
      config.collapsible === 'icon') &&
    (config.side === 'left' || config.side === 'right')
  )
}

export function mergeGlobalThemeConfig(
  partialConfig: Partial<GlobalThemeConfig>,
): GlobalThemeConfig {
  const mergedConfig: GlobalThemeConfig = {
    ...DEFAULT_GLOBAL_THEME_CONFIG,
    ...partialConfig,
    selectedRadius:
      partialConfig.selectedRadius === '1.0rem'
        ? '1rem'
        : partialConfig.selectedRadius ?? DEFAULT_GLOBAL_THEME_CONFIG.selectedRadius,
    lightThemeStyles: isStringRecord(partialConfig.lightThemeStyles)
      ? partialConfig.lightThemeStyles
      : DEFAULT_GLOBAL_THEME_CONFIG.lightThemeStyles,
    darkThemeStyles: isStringRecord(partialConfig.darkThemeStyles)
      ? partialConfig.darkThemeStyles
      : DEFAULT_GLOBAL_THEME_CONFIG.darkThemeStyles,
    brandColorOverrides: isStringRecord(partialConfig.brandColorOverrides)
      ? partialConfig.brandColorOverrides
      : DEFAULT_GLOBAL_THEME_CONFIG.brandColorOverrides,
    importedTheme: isImportedTheme(partialConfig.importedTheme)
      ? partialConfig.importedTheme
      : null,
    themeMode: isThemeMode(partialConfig.themeMode)
      ? partialConfig.themeMode
      : DEFAULT_GLOBAL_THEME_CONFIG.themeMode,
  }

  return synchronizeBuiltInFontSans(mergedConfig)
}

export function readGlobalThemeConfig(
  storage: Pick<Storage, 'getItem'> | undefined,
): GlobalThemeConfig {
  if (!storage) {
    return DEFAULT_GLOBAL_THEME_CONFIG
  }

  const rawValue = storage.getItem(GLOBAL_THEME_STORAGE_KEY)

  if (!rawValue) {
    return DEFAULT_GLOBAL_THEME_CONFIG
  }

  if (isThemeMode(rawValue)) {
    return mergeGlobalThemeConfig({ themeMode: rawValue })
  }

  try {
    const parsedValue = JSON.parse(rawValue)

    if (!parsedValue || typeof parsedValue !== 'object' || Array.isArray(parsedValue)) {
      return DEFAULT_GLOBAL_THEME_CONFIG
    }

    if (!parsedValue.selectedTheme && parsedValue.selectedTweakcnTheme) {
      parsedValue.selectedTheme = parsedValue.selectedTweakcnTheme
    }

    return mergeGlobalThemeConfig(parsedValue as Partial<GlobalThemeConfig>)
  } catch {
    return DEFAULT_GLOBAL_THEME_CONFIG
  }
}

export function writeGlobalThemeConfig(
  config: GlobalThemeConfig,
  storage: Pick<Storage, 'setItem'> | undefined,
) {
  if (!storage) {
    return
  }

  storage.setItem(GLOBAL_THEME_STORAGE_KEY, JSON.stringify(config))
}

export function readDashboardLayoutConfig(
  storage: Pick<Storage, 'getItem'> | undefined,
): DashboardLayoutConfig {
  if (!storage) {
    return DEFAULT_DASHBOARD_LAYOUT_CONFIG
  }

  const rawValue = storage.getItem(DASHBOARD_LAYOUT_STORAGE_KEY)

  if (!rawValue) {
    return DEFAULT_DASHBOARD_LAYOUT_CONFIG
  }

  try {
    const parsedValue = JSON.parse(rawValue)

    if (!isDashboardLayoutConfig(parsedValue)) {
      return DEFAULT_DASHBOARD_LAYOUT_CONFIG
    }

    return parsedValue
  } catch {
    return DEFAULT_DASHBOARD_LAYOUT_CONFIG
  }
}

export function writeDashboardLayoutConfig(
  config: DashboardLayoutConfig,
  storage: Pick<Storage, 'setItem'> | undefined,
) {
  if (!storage) {
    return
  }

  storage.setItem(DASHBOARD_LAYOUT_STORAGE_KEY, JSON.stringify(config))
}

export function resetThemeVariables(doc: Document) {
  const root = doc.documentElement

  RESETTABLE_THEME_VARS.forEach((variableName) => {
    root.style.removeProperty(`--${variableName}`)
  })

  const inlineStyles = root.style
  for (let index = inlineStyles.length - 1; index >= 0; index -= 1) {
    const propertyName = inlineStyles[index]
    if (propertyName.startsWith('--')) {
      root.style.removeProperty(propertyName)
    }
  }
}

export function applyGlobalThemeConfig(
  config: GlobalThemeConfig,
  isDarkMode: boolean,
  doc: Document,
) {
  resetThemeVariables(doc)

  const root = doc.documentElement
  const activeStyles = isDarkMode ? config.darkThemeStyles : config.lightThemeStyles

  Object.entries(activeStyles).forEach(([key, value]) => {
    root.style.setProperty(`--${key}`, value)
  })

  Object.entries(config.brandColorOverrides).forEach(([key, value]) => {
    root.style.setProperty(key, value)
  })

  root.style.setProperty('--radius', config.selectedRadius)
}

export function createThemeInitScript(serverTheme: ThemeMode = DEFAULT_GLOBAL_THEME_CONFIG.themeMode) {
  return `(function(){try{var raw=window.localStorage.getItem('${GLOBAL_THEME_STORAGE_KEY}');var config=${JSON.stringify(
    DEFAULT_GLOBAL_THEME_CONFIG,
  )};var parsedConfig=false;if(raw&&raw!=='light'&&raw!=='dark'&&raw!=='system'){try{var parsed=JSON.parse(raw);if(parsed&&typeof parsed==='object'){config=Object.assign({},config,parsed);parsedConfig=true;}}catch(e){}}var presetFonts=${JSON.stringify(BUILT_IN_FONT_SANS)};if(!config.importedTheme&&presetFonts[config.selectedTheme]){var fonts=presetFonts[config.selectedTheme];var lightStyles=Object.assign({},config.lightThemeStyles);var darkStyles=Object.assign({},config.darkThemeStyles);if(fonts.light){lightStyles['font-sans']=fonts.light;}else{delete lightStyles['font-sans'];}if(fonts.dark){darkStyles['font-sans']=fonts.dark;}else{delete darkStyles['font-sans'];}config.lightThemeStyles=lightStyles;config.darkThemeStyles=darkStyles;if(parsedConfig){try{window.localStorage.setItem('${GLOBAL_THEME_STORAGE_KEY}',JSON.stringify(config));}catch(e){}}}config.themeMode=${JSON.stringify(serverTheme)};var root=document.documentElement;root.classList.remove('light','dark');var resolved=config.themeMode==='system'?(window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):config.themeMode;root.classList.add(resolved);root.style.colorScheme=resolved;var activeStyles=resolved==='dark'?config.darkThemeStyles:config.lightThemeStyles;if(activeStyles&&typeof activeStyles==='object'){Object.entries(activeStyles).forEach(function(entry){root.style.setProperty('--'+entry[0],entry[1]);});}if(config.brandColorOverrides&&typeof config.brandColorOverrides==='object'){Object.entries(config.brandColorOverrides).forEach(function(entry){root.style.setProperty(entry[0],entry[1]);});}if(config.selectedRadius){root.style.setProperty('--radius',config.selectedRadius);}}catch(e){}})();`
}
