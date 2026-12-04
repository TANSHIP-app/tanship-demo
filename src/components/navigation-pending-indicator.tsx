import { useRouterState } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

export function NavigationPendingIndicator() {
  const { t } = useTranslation('common')
  const isLoading = useRouterState({ select: (state) => state.isLoading })

  if (!isLoading) return null

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={t('navigation.pending')}
      className="bg-primary fixed inset-x-0 top-0 z-[100] h-1 animate-pulse"
    >
      <span className="sr-only">{t('navigation.pending')}</span>
    </div>
  )
}
