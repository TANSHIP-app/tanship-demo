import { enUS, zhCN } from 'date-fns/locale'

import { defaultLocale, type SupportedLocale } from './locales'

export function getSupportedLocale(language?: string): SupportedLocale {
  return language?.toLowerCase().startsWith('zh') ? 'zh' : defaultLocale
}

export function getIntlLocale(locale: SupportedLocale) {
  return locale === 'zh' ? 'zh-CN' : 'en-US'
}

export function getDateFnsLocale(locale: SupportedLocale) {
  return locale === 'zh' ? zhCN : enUS
}

export function formatDate(
  value: Date | number | string,
  locale: SupportedLocale,
  options?: Intl.DateTimeFormatOptions,
) {
  return new Intl.DateTimeFormat(getIntlLocale(locale), options).format(new Date(value))
}

export function formatNumber(
  value: number,
  locale: SupportedLocale,
  options?: Intl.NumberFormatOptions,
) {
  return new Intl.NumberFormat(getIntlLocale(locale), options).format(value)
}
