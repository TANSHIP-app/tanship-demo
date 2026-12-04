"use client"

import { motion, useReducedMotion } from "motion/react"
import { AppLink as Link } from '@/components/app-link'
import { Check } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { PricingSectionHeader } from './pricing-section-header'
import { Reveal } from '@/components/reveal'
import { CheckoutLinkButton } from '@/features/payments/components/checkout-link-button'
import {
  getPublicPricingActionConfig,
  getPublicPricingContent,
  isPlanDisabled,
} from '@/features/landing/lib/public-pricing'
import { getLocaleFromLanguage } from '@/lib/auth-redirect'
import { useAuthSession } from '@/hooks/use-auth-session'
import { typographyVariants } from '@/lib/typography'
import { localizePublicHref } from '@/i18n/public-url'

export function PricingSection() {
  const { t, i18n } = useTranslation('landing')
  const [isYearly, setIsYearly] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const { data: session } = useAuthSession()
  const currentTier = session?.membership?.tier ?? 'free'
  const plans = getPublicPricingContent(t, isYearly)

  return (
    <section id="pricing" className="py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <Reveal>
          <PricingSectionHeader
            isYearly={isYearly}
            onBillingCycleChange={setIsYearly}
          />
        </Reveal>

        {/* Pricing Cards */}
        <div className="mx-auto max-w-6xl">
          <div className="rounded-xl border">
            <div className="grid lg:grid-cols-3">
              {plans.map((plan, index) => {
                const action = getPublicPricingActionConfig(plan, {
                  locale,
                  returnTo: localizePublicHref('/#pricing', locale),
                  getStartedLabel: t('pricing.getStarted'),
                  subscribeLabel: t('payments.actions.subscribe'),
                  buyLifetimeLabel: t('payments.actions.buyLifetime'),
                })

                return (
                <motion.div
                  key={plan.productId}
                  initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.5, delay: index * 0.12, ease: "easeOut" }}
                  className={`p-8 grid grid-rows-subgrid row-span-4 gap-6 ${
                    plan.popular
                      ? 'relative z-10 my-2 rounded-xl bg-card border-transparent shadow-2xl shadow-primary/25 ring-2 ring-primary backdrop-blur lg:-my-4'
                      : ''
                  }`}
                >
                  {/* Popular Badge */}
                  {plan.popular && (
                    <div className={typographyVariants({ role: 'caption', className: 'absolute left-1/2 top-0 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary px-3 py-1 font-medium leading-normal text-primary-foreground shadow-md ring-1 ring-primary/20' })}>
                      {t('pricing.popular')}
                    </div>
                  )}

                  {/* Plan Header */}
                  <div className="text-center">
                    <div className={typographyVariants({ role: 'subsectionTitle', className: 'mb-2 font-medium leading-normal' })}>{plan.name}</div>
                    <div className={typographyVariants({ role: 'supporting', className: 'leading-normal' })}>{plan.description}</div>
                  </div>

                  {/* Pricing */}
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className={typographyVariants({ role: 'supporting', className: 'leading-normal' })}>/{plan.frequencyLabel}</span>
                  </div>

                  {/* CTA Button */}
                  <div>
                    {action.kind === 'free' ? (
                      <Button
                        className={`w-full cursor-pointer my-2 ${
                          plan.popular
                            ? 'shadow-md border-[0.5px] border-white/25 shadow-black/20 bg-primary ring-1 ring-primary/15 text-primary-foreground hover:bg-primary/90'
                            : 'shadow-sm shadow-black/15 border border-transparent bg-background ring-1 ring-foreground/10 hover:bg-muted/50'
                        }`}
                        variant={plan.popular ? 'default' : 'secondary'}
                        asChild
                      >
                        <Link href={action.href}>{action.label}</Link>
                      </Button>
                    ) : (
                      <CheckoutLinkButton
                        className={`w-full cursor-pointer my-2 ${
                          plan.popular
                            ? 'shadow-md border-[0.5px] border-white/25 shadow-black/20 bg-primary ring-1 ring-primary/15 text-primary-foreground hover:bg-primary/90'
                            : 'shadow-sm shadow-black/15 border border-transparent bg-background ring-1 ring-foreground/10 hover:bg-muted/50'
                        }`}
                        disabled={isPlanDisabled(plan.productId, currentTier)}
                        variant={plan.popular ? 'default' : 'secondary'}
                        productId={action.productId}
                        priceId={action.priceId}
                        billingInterval={action.billingInterval}
                        returnTo={action.returnTo}
                      >
                        {action.label}
                      </CheckoutLinkButton>
                    )}
                  </div>

                  {/* Features */}
                  <div>
                    <ul role="list" className={typographyVariants({ role: 'supporting', className: 'space-y-3 leading-normal text-foreground' })}>
                      {plan.includesPrevious && (
                        <li className="flex items-center gap-3 font-medium">
                          {plan.includesPrevious}:
                        </li>
                      )}
                      {plan.features.map((feature) => (
                        <li key={feature.id} className="flex items-center gap-3">
                          <Check className="text-muted-foreground size-4 flex-shrink-0" strokeWidth={2.5} />
                          <span>{feature.label}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
