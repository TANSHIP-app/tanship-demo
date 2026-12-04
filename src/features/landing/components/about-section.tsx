"use client"

import { motion, useReducedMotion } from "motion/react"
import { AppLink as Link } from '@/components/app-link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent } from '@/components/ui/card'
import { CardDecorator } from '@/components/ui/card-decorator'
import { BookOpen, Code, Palette, Layout, Crown } from 'lucide-react'
import { Reveal } from '@/components/reveal'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'

export function AboutSection() {
  const { t } = useTranslation('landing')
  const shouldReduceMotion = useReducedMotion()
  const values = [
    { icon: Code, title: t('about.values.developerTitle'), description: t('about.values.developerDescription') },
    { icon: Palette, title: t('about.values.designTitle'), description: t('about.values.designDescription') },
    { icon: Layout, title: t('about.values.productionTitle'), description: t('about.values.productionDescription') },
    { icon: Crown, title: t('about.values.qualityTitle'), description: t('about.values.qualityDescription') },
  ]

  return (
    <section id="about" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-4xl text-center mb-16">
            <Badge variant="outline" className="mb-4">
              {t('about.badge')}
            </Badge>
            <h2 className={landingPageTextVariants({ role: 'sectionTitle', className: 'mb-6' })}>
              {t('about.title')}
            </h2>
            <p className={landingPageTextVariants({ role: 'sectionLead', className: 'mb-8' })}>
              {t('about.description')}
            </p>
          </div>
        </Reveal>

        {/* Modern Values Grid with Enhanced Design */}
        <div className="grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 xl:grid-cols-4 mb-12">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: (index % 4) * 0.1, ease: "easeOut" }}
              className="h-full"
            >
              <Card className='group shadow-xs py-2 h-full'>
                <CardContent className='p-8'>
                  <div className='flex flex-col items-center text-center'>
                    <CardDecorator>
                      <value.icon className='h-6 w-6' aria-hidden />
                    </CardDecorator>
                    <h3 className={typographyVariants({ role: 'body', className: 'mt-6 font-medium leading-6' })}>{value.title}</h3>
                    <p className={typographyVariants({ role: 'supporting', className: 'mt-3 leading-5' })}>{value.description}</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Call to Action */}
        <Reveal>
          <div className="mt-16 text-center">
            <div className="flex items-center justify-center gap-2 mb-6">
              <span className={typographyVariants({ role: 'body', className: 'leading-6 text-muted-foreground' })}>{t('about.madeWithLove')}</span>
            </div>
            <div className="flex justify-center">
              <Button size="lg" className="cursor-pointer" asChild>
                <Link href="/about">
                  <BookOpen className="mr-2 h-4 w-4" />
                  {t('about.github')}
                </Link>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
