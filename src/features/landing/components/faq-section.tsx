"use client"

import { motion, useReducedMotion } from "motion/react"
import { CircleHelp } from 'lucide-react'
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion'
import { Badge } from '@/components/ui/badge'
import { Reveal } from '@/components/reveal'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { getLandingFaqItems } from '@/features/landing/lib/faq-items'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'

const FaqSection = () => {
  const { t } = useTranslation('landing')
  const shouldReduceMotion = useReducedMotion()
  const faqItems = getLandingFaqItems(t)

  return (
    <section id="faq" className="py-24 sm:py-32 bg-muted/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-16">
            <Badge variant="outline" className="mb-4">{t('faq.badge')}</Badge>
            <h2 className={landingPageTextVariants({ role: 'sectionTitle', className: 'mb-4' })}>
              {t('faq.title')}
            </h2>
            <p className={landingPageTextVariants({ role: 'sectionLead' })}>
              {t('faq.description')}
            </p>
          </div>
        </Reveal>

        {/* FAQ Content */}
        <div className="max-w-4xl mx-auto">
          <div className='bg-transparent'>
            <div className='p-0'>
              <Accordion type='single' collapsible className='space-y-5'>
                {faqItems.map((item, index) => (
                  <motion.div
                    key={item.question}
                    initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-80px" }}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
                  >
                    <AccordionItem value={`item-${index + 1}`} className='rounded-md !border bg-transparent'>
                      <AccordionTrigger className='group/faq cursor-pointer items-center gap-4 rounded-none bg-transparent py-2 ps-3 pe-4 hover:no-underline data-[state=open]:border-b'>
                        <div className='flex items-center gap-4'>
                          <div className='bg-primary/10 text-primary flex size-9 shrink-0 items-center justify-center rounded-full'>
                            <CircleHelp className='size-5' />
                          </div>
                          <span className={typographyVariants({ role: 'label', className: 'text-start font-semibold underline-offset-4 group-hover/faq:underline' })}>{item.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent className={typographyVariants({ role: 'supporting', className: 'bg-transparent p-4 leading-5 text-foreground' })}>{item.answer}</AccordionContent>
                    </AccordionItem>
                  </motion.div>
                ))}
              </Accordion>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export { FaqSection }
