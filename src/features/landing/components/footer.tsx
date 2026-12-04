"use client"

import { useLocation } from '@tanstack/react-router'
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { useTranslation } from 'react-i18next'
import { useMemo, useState } from 'react'
import type { TFunction } from 'i18next'
import { Separator } from '@/components/ui/separator'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Logo } from '@/components/logo'
import { AppLink } from '@/components/app-link'
import { siteChromeTextVariants } from '@/components/landing/site-chrome-typography'
import { Github, Twitter, Linkedin, Youtube, Heart } from 'lucide-react'
import { resolveMarketingHref } from '@/features/landing/lib/marketing-navigation'
import { cn } from '@/lib/utils'
import { LoadingSpinner } from '@/components/ui/loading-spinner'
import { showDemoAction } from '@/lib/demo-action'

const createNewsletterSchema = (t: TFunction<'landing'>) => z.object({
  email: z.string().email({
    message: t('footer.emailError'),
  }),
})

type NewsletterFormValues = z.infer<ReturnType<typeof createNewsletterSchema>>
type NewsletterSubmitStatus = 'idle' | 'submitting' | 'accepted' | 'rate_limited' | 'unavailable'

const socialLinks = [
  { name: 'Twitter', href: 'https://tanship.app', icon: Twitter },
  { name: 'GitHub', href: 'https://tanship.app', icon: Github },
  { name: 'LinkedIn', href: 'https://tanship.app', icon: Linkedin },
  { name: 'YouTube', href: 'https://tanship.app', icon: Youtube },
]

export function LandingFooter() {
  const { t } = useTranslation('landing')
  const { t: newsletterT } = useTranslation('newsletter')
  const [newsletterStatus, setNewsletterStatus] = useState<NewsletterSubmitStatus>('idle')
  const newsletterSchema = useMemo(() => createNewsletterSchema(t), [t])
  const newsletterResolver = useMemo(() => zodResolver(newsletterSchema), [newsletterSchema])
  const footerLinks = {
    product: [
      { name: t('navigation.home'), href: '/' },
      { name: t('navigation.pricing'), href: '#pricing' },
    ],
    company: [
      { name: t('navigation.about'), href: '/about' },
    ],
    resources: [{ name: t('navigation.blog'), href: '/blog' }],
    legal: [{ name: t('navigation.privacy'), href: '/privacy' }],
  }
  const pathname = useLocation({
    select: (location) => location.pathname,
  })
  const form = useForm<NewsletterFormValues>({
    resolver: newsletterResolver,
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(_values: NewsletterFormValues) {
    setNewsletterStatus('unavailable')
    showDemoAction(t('demo.actionUnavailable', { ns: 'common' }))
  }

  return (
    <footer className="border-t bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        {/* Main Footer Content */}
        <div className="grid gap-8 grid-cols-4 lg:grid-cols-6">
          {/* Brand Column */}
          <div className="col-span-4 lg:col-span-2 max-w-2xl">
            <div className="flex items-center space-x-2 mb-4 max-lg:justify-center">
              <div className="flex items-center space-x-2">
                <Logo size={40} />
                <span className={siteChromeTextVariants({ role: 'brand' })}>TANSHIP Demo</span>
              </div>
            </div>
            <p className={cn(siteChromeTextVariants({ role: 'body' }), 'mb-6 max-lg:text-center max-lg:flex max-lg:justify-center')}>
              {t('footer.description')}
            </p>
            <div className="flex space-x-4 max-lg:justify-center">
              {socialLinks.map((social) => (
                <Button key={social.name} variant="ghost" size="icon" asChild>
                  <a
                    href={social.href}
                    aria-label={social.name}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                </Button>
              ))}
            </div>

            {/* Newsletter */}
            <div className="mt-8 max-lg:text-center">
              <h3 className={cn(siteChromeTextVariants({ role: 'section' }), 'mb-2')}>{t('footer.stayUpdated')}</h3>
              <p className={cn(siteChromeTextVariants({ role: 'body' }), 'mb-4')}>
                {t('footer.newsletterDescription')}
              </p>
              <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-2 max-w-md max-lg:mx-auto sm:flex-row">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem className="flex-1">
                        <FormLabel className="sr-only">{t('footer.emailLabel')}</FormLabel>
                        <FormControl>
                          <Input
                            disabled={newsletterStatus === 'submitting'}
                            type="email"
                            placeholder={t('footer.emailPlaceholder')}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button
                    type="submit"
                    className="cursor-pointer"
                    disabled={newsletterStatus === 'submitting'}
                  >
                    {newsletterStatus === 'submitting' ? (
                      <>
                        <LoadingSpinner inline size="sm" />
                        {newsletterT('footer.submitting')}
                      </>
                    ) : t('footer.subscribe')}
                  </Button>
                </form>
              </Form>
              <div
                aria-live="polite"
                className={cn(siteChromeTextVariants({ role: 'body' }), 'mt-2 min-h-5')}
              >
                {newsletterStatus === 'accepted'
                  ? newsletterT('footer.accepted')
                  : newsletterStatus === 'rate_limited'
                    ? newsletterT('footer.rateLimited')
                    : newsletterStatus === 'unavailable'
                      ? newsletterT('footer.unavailable')
                      : null}
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className='max-md:col-span-2 lg:col-span-1'>
            <h4 className={cn(siteChromeTextVariants({ role: 'section' }), 'mb-4')}>{t('navigation.product')}</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={resolveMarketingHref(pathname, link.href)}
                    className={cn(siteChromeTextVariants({ role: 'link' }), 'hover:text-foreground transition-colors')}
                  >
                    {link.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className='max-md:col-span-2 lg:col-span-1'>
            <h4 className={cn(siteChromeTextVariants({ role: 'section' }), 'mb-4')}>{t('navigation.company')}</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={resolveMarketingHref(pathname, link.href)}
                    className={cn(siteChromeTextVariants({ role: 'link' }), 'hover:text-foreground transition-colors')}
                  >
                    {link.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className='max-md:col-span-2 lg:col-span-1'>
            <h4 className={cn(siteChromeTextVariants({ role: 'section' }), 'mb-4')}>{t('navigation.resources')}</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={resolveMarketingHref(pathname, link.href)}
                    className={cn(siteChromeTextVariants({ role: 'link' }), 'hover:text-foreground transition-colors')}
                  >
                    {link.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          <div className='max-md:col-span-2 lg:col-span-1'>
            <h4 className={cn(siteChromeTextVariants({ role: 'section' }), 'mb-4')}>{t('navigation.legal')}</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <AppLink
                    href={resolveMarketingHref(pathname, link.href)}
                    className={cn(siteChromeTextVariants({ role: 'link' }), 'hover:text-foreground transition-colors')}
                  >
                    {link.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <Separator className="my-8" />

        {/* Bottom Footer */}
        <div className="flex flex-col lg:flex-row justify-between items-center gap-2">
          <div className={cn(siteChromeTextVariants({ role: 'body' }), 'flex flex-col sm:flex-row items-center gap-2')}>
            <div className="flex items-center gap-1">
              <span>{t('footer.madeWith')}</span>
              <Heart className="h-4 w-4 text-red-500 fill-current" />
              <span>{t('footer.by')}</span>
              <span className="font-semibold text-foreground">
                TANSHIP
              </span>
            </div>
            <span className="hidden sm:inline">•</span>
            <span>© {new Date().getFullYear()} {t('footer.developerCommunity')}</span>
          </div>
          <div className="hidden lg:flex items-center space-x-4 text-muted-foreground mt-4 md:mt-0">
            <a
              href="https://TANSHIP.app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TANSHIP"
              className="hover:text-foreground transition-colors"
            >
              <Logo size={40} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
