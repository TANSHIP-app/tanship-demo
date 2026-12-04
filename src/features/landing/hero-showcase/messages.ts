import { useTranslation } from 'react-i18next'

import { heroShowcase as enMessages } from '@/i18n/locales/en/hero-showcase'
import { heroShowcase as zhMessages } from '@/i18n/locales/zh/hero-showcase'

type WidenStrings<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly WidenStrings<U>[]
    : T extends object
      ? { [K in keyof T]: WidenStrings<T[K]> }
      : T

export type HeroShowcaseMessages = WidenStrings<typeof enMessages>

export function useHeroShowcaseMessages(): HeroShowcaseMessages {
  const { i18n } = useTranslation('heroShowcase')

  return i18n.resolvedLanguage === 'zh' ? zhMessages : enMessages
}
