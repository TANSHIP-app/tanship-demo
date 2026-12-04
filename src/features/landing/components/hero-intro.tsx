"use client"

import { ArrowRight, LayoutDashboard, Star } from 'lucide-react'
import { useTranslation } from 'react-i18next'

import { AppLink as Link } from '@/components/app-link'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'

export function LandingHeroIntro() {
  const { t } = useTranslation('landing')

  return (
    <div className="mx-auto flex w-full max-w-[42rem] flex-col items-center px-6 text-center lg:mx-0 lg:w-auto lg:max-w-none lg:items-start lg:px-0 lg:text-left">
      <div className="mb-8 flex justify-center lg:justify-start">
        <Badge variant="outline" className="border-foreground px-4 py-2">
          <Star className="mr-2 size-3 fill-current" />
          {t('hero.badge')}
          <ArrowRight className="ml-2 size-3" />
        </Badge>
      </div>

      <h1
        className={landingPageTextVariants({
          role: 'heroTitle',
          className: 'mb-6',
        })}
      >
        {t('hero.titleBefore')}{' '}
        <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
          {t('hero.titleAccent')}{' '}
        </span>
        {t('hero.titleAfter')}
      </h1>

      <p
        className={landingPageTextVariants({
          role: 'heroLead',
          className: 'mx-auto mb-10 max-w-2xl lg:mx-0',
        })}
      >
        {t('hero.description')}
      </p>

      <div className="flex flex-col gap-4 sm:flex-row sm:justify-center lg:justify-start">
        <Button
          size="lg"
          className={landingPageTextVariants({
            role: 'heroAction',
            className: 'cursor-pointer',
          })}
          asChild
        >
          <Link href="/sign-up">
            {t('hero.getStarted')}
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </Button>
        <Button
          variant="outline"
          size="lg"
          className={landingPageTextVariants({
            role: 'heroAction',
            className: 'cursor-pointer',
          })}
          asChild
        >
          <Link href="/dashboard">
            <LayoutDashboard className="mr-2 size-4" />
            {t('hero.viewGithub')}
          </Link>
        </Button>
      </div>

    </div>
  )
}
