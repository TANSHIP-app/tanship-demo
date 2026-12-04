import { createInstance, type InitOptions } from 'i18next'

import { defaultLocale, supportedLocales, type SupportedLocale } from './locales'
import { namespaces, resources } from './resources'

const isTestEnvironment = typeof process !== 'undefined' && process.env.NODE_ENV === 'test'

export const i18nOptions = {
  resources,
  supportedLngs: supportedLocales,
  fallbackLng: defaultLocale,
  defaultNS: 'common',
  ns: namespaces,
  interpolation: {
    escapeValue: false,
  },
  initAsync: false,
  saveMissing: isTestEnvironment,
  missingKeyHandler: isTestEnvironment
    ? (_languages, namespace, key) => {
        throw new Error(`Missing i18n key: ${namespace}:${key}`)
      }
    : undefined,
  missingInterpolationHandler: isTestEnvironment
    ? (_text, value) => {
        const key = Array.isArray(value) ? value.at(-1) : value
        throw new Error(`Missing i18n interpolation: ${key}`)
      }
    : undefined,
} satisfies InitOptions

export function createI18nInstance(locale: SupportedLocale) {
  const instance = createInstance()

  void instance.init({
    ...i18nOptions,
    lng: locale,
  })

  return instance
}
