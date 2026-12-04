export const supportedLocales = ['en', 'zh'] as const

export type SupportedLocale = (typeof supportedLocales)[number]

export const defaultLocale: SupportedLocale = 'en'

export function getHtmlLanguage(locale: SupportedLocale) {
  return locale === 'zh' ? 'zh-CN' : 'en'
}
