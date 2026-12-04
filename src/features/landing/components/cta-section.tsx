"use client"

import { ArrowRight, TrendingUp, LayoutDashboard } from 'lucide-react'
import { AppLink as Link } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Reveal } from '@/components/reveal'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'

export function CTASection() {
  const { t } = useTranslation('landing')
  return (
    <section className='py-16 lg:py-24'>
      <div className='container mx-auto px-4 lg:px-8'>
        <Reveal className='mx-auto max-w-4xl'>
          <div className='text-center'>
            <div className='space-y-8'>
              {/* Badge and Stats */}
              <div className='flex flex-col items-center gap-4'>
                <Badge variant='outline' className='flex items-center gap-2'>
                  <TrendingUp className='size-3' />
                  {t('cta.badge')}
                </Badge>

                <div className={typographyVariants({ role: 'supporting', className: 'flex items-center gap-4 leading-5' })}>
                  <span className='flex items-center gap-1'>
                    <div className='size-2 rounded-full bg-green-500' />
                    {t('cta.blocks')}
                  </span>
                  <Separator orientation='vertical' className='!h-4' />
                  <span>{t('cta.downloads')}</span>
                  <Separator orientation='vertical' className='!h-4' />
                  <span>{t('cta.rating')}</span>
                </div>
              </div>

              {/* Main Content */}
              <div className='space-y-6'>
                <h2 className={landingPageTextVariants({ role: 'sectionTitle', className: 'text-balance' })}>
                  {t('cta.title')}
                </h2>

                <p className={landingPageTextVariants({ role: 'sectionLead', className: 'mx-auto max-w-2xl' })}>
                  {t('cta.description')}
                </p>
              </div>

              {/* CTA Buttons */}
              <div className='flex flex-col justify-center gap-4 sm:flex-row sm:gap-6'>
                <Button size='lg' className='cursor-pointer' asChild>
                  <Link href="/sign-up">
                    <ArrowRight className='me-2 size-5' />
                    {t('cta.browse')}
                  </Link>
                </Button>
                <Button variant='outline' size='lg' className='cursor-pointer group' asChild>
                  <Link href="/dashboard">
                    <LayoutDashboard className='me-2 size-5' />
                    {t('cta.github')}
                    <ArrowRight className='ms-2 size-4 transition-transform group-hover:translate-x-1' />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
