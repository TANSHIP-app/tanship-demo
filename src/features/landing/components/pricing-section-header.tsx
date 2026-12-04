"use client"

import { Badge } from '@/components/ui/badge'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import {
  PUBLIC_PAGE_HEADER_WIDTH_CLASS,
  publicPageTextVariants,
  type PublicPageSurface,
} from '@/components/landing/public-page-typography'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { cn } from '@/lib/utils'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'

interface PricingSectionHeaderProps {
  headingLevel?: 'h1' | 'h2'
  isYearly: boolean
  onBillingCycleChange: (isYearly: boolean) => void
  surface?: PublicPageSurface
}

export function PricingSectionHeader({
  headingLevel = 'h2',
  isYearly,
  onBillingCycleChange,
  surface = 'embedded',
}: PricingSectionHeaderProps) {
  const HeadingTag = headingLevel
  const { t } = useTranslation('landing')

  return (
    <div className={cn(surface === 'public' ? PUBLIC_PAGE_HEADER_WIDTH_CLASS : 'mx-auto max-w-2xl', 'mb-12 text-center')}>
      <Badge variant="outline" className="mb-4">
        {t('pricing.badge')}
      </Badge>
      <HeadingTag className={surface === 'public' ? publicPageTextVariants({ role: 'title', className: 'mb-4 text-balance' }) : landingPageTextVariants({ role: 'sectionTitle', className: 'mb-4 text-balance' })}>
        {t('pricing.title')}
      </HeadingTag>
      <p className={surface === 'public' ? publicPageTextVariants({ role: 'lead', className: 'mb-8' }) : typographyVariants({ role: 'body', className: 'mb-8 text-muted-foreground' })}>
        {t('pricing.description')}
      </p>

      <div className="mb-2 flex items-center justify-center">
        <ToggleGroup
          type="single"
          value={isYearly ? 'yearly' : 'monthly'}
          onValueChange={(value) => onBillingCycleChange(value === 'yearly')}
          className="cursor-pointer rounded-full border-none bg-secondary p-1 text-secondary-foreground shadow-none"
        >
          <ToggleGroupItem
            value="monthly"
            className="cursor-pointer !rounded-full border border-transparent px-6 transition-colors data-[state=on]:border-border data-[state=on]:bg-background data-[state=on]:text-foreground hover:bg-transparent"
          >
            {t('pricing.monthly')}
          </ToggleGroupItem>
          <ToggleGroupItem
            value="yearly"
            className="cursor-pointer !rounded-full border border-transparent px-6 transition-colors data-[state=on]:border-border data-[state=on]:bg-background data-[state=on]:text-foreground hover:bg-transparent"
          >
            {t('pricing.annually')}
          </ToggleGroupItem>
        </ToggleGroup>
      </div>

      <p className={surface === 'public' ? typographyVariants({ role: 'supporting', className: 'leading-5' }) : typographyVariants({ role: 'supporting' })}>
        <span className="font-semibold text-primary">{t('pricing.save')}</span>{' '}{t('pricing.annualBilling')}
      </p>
    </div>
  )
}
