import { themePresets } from '@/utils/theme-presets'
import type { ColorTheme } from '@/types/theme-customizer'

export const colorThemes: ColorTheme[] = Object.entries(themePresets).map(
  ([key, preset]) => ({
    name: preset.label || key,
    value: key,
    preset,
  }),
)
