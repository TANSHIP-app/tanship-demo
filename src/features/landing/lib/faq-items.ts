import type { TFunction } from 'i18next'

export type LandingFaqItem = {
  question: string
  answer: string
}

export function getLandingFaqItems(t: TFunction<'landing'>): LandingFaqItem[] {
  const items = t('faq.items', {
    ns: 'landing',
    returnObjects: true,
  }) as readonly LandingFaqItem[]

  return [...items]
}
