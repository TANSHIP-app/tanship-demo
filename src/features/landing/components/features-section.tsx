"use client"

import {
  BarChart3,
  Zap,
  Users,
  ArrowRight,
  Database,
  Package,
  Crown,
  Layout,
  Palette
} from 'lucide-react'
import { AppLink as Link } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Image3D } from '@/components/image-3d'
import { Reveal } from '@/components/reveal'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'

export function FeaturesSection() {
  const { t } = useTranslation('landing')
  const mainFeatures = [
    { icon: Package, title: t('features.items.curatedTitle'), description: t('features.items.curatedDescription') },
    { icon: Crown, title: t('features.items.optionsTitle'), description: t('features.items.optionsDescription') },
    { icon: Layout, title: t('features.items.templatesTitle'), description: t('features.items.templatesDescription') },
    { icon: Zap, title: t('features.items.updatesTitle'), description: t('features.items.updatesDescription') },
  ]
  const secondaryFeatures = [
    { icon: BarChart3, title: t('features.items.frameworksTitle'), description: t('features.items.frameworksDescription') },
    { icon: Palette, title: t('features.items.stackTitle'), description: t('features.items.stackDescription') },
    { icon: Users, title: t('features.items.responsiveTitle'), description: t('features.items.responsiveDescription') },
    { icon: Database, title: t('features.items.developerTitle'), description: t('features.items.developerDescription') },
  ]
  return (
    <section id="features" className="py-24 sm:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-16">
            <Badge variant="outline" className="mb-4">{t('features.badge')}</Badge>
            <h2 className={landingPageTextVariants({ role: 'sectionTitle', className: 'mb-4' })}>
              {t('features.title')}
            </h2>
            <p className={landingPageTextVariants({ role: 'sectionLead' })}>
              {t('features.description')}
            </p>
          </div>
        </Reveal>

        {/* First Feature Section */}
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16 mb-24">
          {/* Left Image */}
          <Image3D
            lightSrc="/feature-1-light.webp"
            darkSrc="/feature-1-dark.webp"
            alt={t('features.analyticsAlt')}
            direction="left"
          />
          {/* Right Content */}
          <div className="space-y-6">
            <div className="space-y-4">
              <h3 className={landingPageTextVariants({ role: 'featureTitle' })}>
                {t('features.firstTitle')}
              </h3>
              <p className={typographyVariants({ role: 'body', className: 'leading-6 text-muted-foreground text-pretty' })}>
                {t('features.firstDescription')}
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {mainFeatures.map((feature, index) => (
                <li key={index} className="group hover:bg-accent/5 flex items-start gap-3 p-2 rounded-lg transition-colors">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center">
                    <feature.icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={typographyVariants({ role: 'body', className: 'font-medium leading-6' })}>{feature.title}</h3>
                    <p className={typographyVariants({ role: 'supporting', className: 'mt-1 leading-5' })}>{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="flex flex-col sm:flex-row gap-4 pe-4 pt-2">
              <Button size="lg" className="cursor-pointer" asChild>
                <Link href="/dashboard" className='flex items-center'>
                  {t('features.browseTemplates')}
                  <ArrowRight className="ms-2 size-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" className="cursor-pointer" asChild>
                <Link href="#pricing">
                  {t('features.viewComponents')}
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>

        {/* Second Feature Section - Flipped Layout */}
        <Reveal className="grid items-center gap-12 lg:grid-cols-2 lg:gap-8 xl:gap-16">
          {/* Left Content */}
          <div className="space-y-6 order-2 lg:order-1">
            <div className="space-y-4">
              <h3 className={landingPageTextVariants({ role: 'featureTitle' })}>
                {t('features.secondTitle')}
              </h3>
              <p className={typographyVariants({ role: 'body', className: 'leading-6 text-muted-foreground text-pretty' })}>
                {t('features.secondDescription')}
              </p>
            </div>

            <ul className="grid gap-4 sm:grid-cols-2">
              {secondaryFeatures.map((feature, index) => (
                <li key={index} className="group hover:bg-accent/5 flex items-start gap-3 p-2 rounded-lg transition-colors">
                  <div className="mt-0.5 flex shrink-0 items-center justify-center">
                    <feature.icon className="size-5 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className={typographyVariants({ role: 'body', className: 'font-medium leading-6' })}>{feature.title}</h3>
                    <p className={typographyVariants({ role: 'supporting', className: 'mt-1 leading-5' })}>{feature.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Image */}
          <Image3D
            lightSrc="/feature-2-light.webp"
            darkSrc="/feature-2-dark.webp"
            alt={t('features.performanceAlt')}
            direction="right"
            className="order-1 lg:order-2"
          />
        </Reveal>
      </div>
    </section>
  )
}
