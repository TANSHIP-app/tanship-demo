"use client"

import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { showDemoAction } from '@/lib/demo-action'
import { NewsletterPageCard } from './newsletter-page-card'

export function NewsletterUnsubscribePage({ token: _token }: { token: string | null }) {
  const { t } = useTranslation('newsletter')
  return (
    <NewsletterPageCard
      title={t('pages.unsubscribe.unavailable.title')}
      description={t('demo.actionUnavailable', { ns: 'common' })}
    >
      <Button
        type="button"
        onClick={() => showDemoAction(t('demo.actionUnavailable', { ns: 'common' }))}
      >
        {t('pages.unsubscribe.active.action')}
      </Button>
    </NewsletterPageCard>
  )
}
