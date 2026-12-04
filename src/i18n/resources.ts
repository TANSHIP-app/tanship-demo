import { auth as enAuth } from './locales/en/auth'
import { common as enCommon } from './locales/en/common'
import { heroShowcase as enHeroShowcase } from './locales/en/hero-showcase'
import { dashboard as enDashboard } from './locales/en/dashboard'
import { landing as enLanding } from './locales/en/landing'
import { newsletter as enNewsletter } from './locales/en/newsletter'
import { auth as zhAuth } from './locales/zh/auth'
import { common as zhCommon } from './locales/zh/common'
import { heroShowcase as zhHeroShowcase } from './locales/zh/hero-showcase'
import { dashboard as zhDashboard } from './locales/zh/dashboard'
import { landing as zhLanding } from './locales/zh/landing'
import { newsletter as zhNewsletter } from './locales/zh/newsletter'

export const namespaces = [
  'common',
  'landing',
  'auth',
  'dashboard',
  'newsletter',
  'heroShowcase',
] as const

export const resources = {
  en: {
    common: enCommon,
    landing: enLanding,
    auth: enAuth,
    dashboard: enDashboard,
    newsletter: enNewsletter,
    heroShowcase: enHeroShowcase,
  },
  zh: {
    common: zhCommon,
    landing: zhLanding,
    auth: zhAuth,
    dashboard: zhDashboard,
    newsletter: zhNewsletter,
    heroShowcase: zhHeroShowcase,
  },
} as const
