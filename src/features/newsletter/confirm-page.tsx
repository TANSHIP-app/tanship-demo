"use client"

import { useTranslation } from 'react-i18next'

import { NewsletterPageCard } from './newsletter-page-card'

export function NewsletterConfirmPage({ token: _token }: { token: string | null }) {
  const { t } = useTranslation('newsletter')
  return (
    <NewsletterPageCard
      title={t('pages.confirm.unavailable.title')}
      description={t('demo.actionUnavailable', { ns: 'common' })}
    />
  )
}
