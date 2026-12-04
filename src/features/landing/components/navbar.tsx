"use client"

import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useLocation } from '@tanstack/react-router'
import { AppLink as Link } from "@/components/app-link"
import { Menu, LayoutDashboard } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle
} from '@/components/ui/sheet'
import { Logo } from '@/components/logo'
import { siteChromeTextVariants } from '@/components/landing/site-chrome-typography'
import { LanguageSwitcher } from '@/components/language-switcher'
import { ModeToggle } from '@/components/mode-toggle'
import { UserAccountMenu } from '@/components/user-account-menu'
import { useCurrentUser } from '@/hooks/use-current-user'
import { cn } from '@/lib/utils'
import {
  resolveMarketingHref,
  shouldSmoothScrollToSection,
} from '@/features/landing/lib/marketing-navigation'

// Smooth scroll function
const smoothScrollTo = (targetId: string) => {
  if (targetId.startsWith('#')) {
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      })
    }
  }
}

export function LandingNavbar() {
  const { t } = useTranslation('landing')
  const [isOpen, setIsOpen] = useState(false)
  const { data: session, user: currentUser } = useCurrentUser()
  const pathname = useLocation({
    select: (location) => location.pathname,
  })
  const navigationItems = [
    { name: t('navigation.home'), href: '/' },
    { name: t('navigation.pricing'), href: '#pricing' },
    { name: t('navigation.blog'), href: '/blog' },
    { name: t('navigation.about'), href: '/about' },
    { name: t('navigation.privacy'), href: '/privacy' },
  ]
  const user = currentUser
    ? {
        name: currentUser.displayName,
        email: currentUser.email,
        image: currentUser.displayImage,
        membership: session!.membership,
      }
    : null
  const isAuthenticated = !!user
  return (
    <header className="sticky top-0 z-50 w-full">
      <div className="h-[var(--site-navbar-height)] bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex h-full items-center justify-between">
        {/* Logo */}
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="flex items-center space-x-2 cursor-pointer"
          aria-label={t('navigation.scrollToTop')}
        >
          <Logo size={40} />
          <span className={siteChromeTextVariants({ role: 'brand' })}>
            TANSHIP Demo
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex">
          {navigationItems.map((item) => (
            <Link
              key={item.href}
              href={resolveMarketingHref(pathname, item.href)}
              className={cn(siteChromeTextVariants({ role: 'primary' }), 'inline-flex h-10 w-max items-center justify-center px-4 py-2 transition-colors hover:text-primary focus:text-primary focus:outline-none cursor-pointer')}
              onClick={(e: React.MouseEvent) => {
                const resolvedHref = resolveMarketingHref(pathname, item.href)

                if (shouldSmoothScrollToSection(pathname, resolvedHref)) {
                  e.preventDefault()
                  smoothScrollTo(resolvedHref)
                }
              }}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center space-x-2">
          <LanguageSwitcher variant="ghost" />
          <ModeToggle variant="ghost" />
          <Button variant="ghost" size="icon" asChild className="cursor-pointer">
            <Link href="/dashboard" aria-label={t('navigation.openDashboard')}>
              <LayoutDashboard className="size-4" />
            </Link>
          </Button>
          {isAuthenticated && user ? (
            <UserAccountMenu variant="navbar" user={user} />
          ) : (
            <Button asChild className="cursor-pointer">
              <Link href="/sign-up">{t('navigation.getStarted')}</Link>
            </Button>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="ghost" size="icon" className="cursor-pointer">
              <Menu className="size-6" strokeWidth={2.5} />
              <span className="sr-only">{t('navigation.toggleMenu')}</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="sm:w-[400px] p-0 gap-0 [&>button]:hidden overflow-hidden flex flex-col">
            <SheetTitle className="sr-only">{t('navigation.toggleMenu')}</SheetTitle>
            <div className="flex flex-col h-full">
              {/* Header */}
              <SheetHeader className="space-y-0 px-6 py-3 pb-2 border-b">
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
                    className="cursor-pointer"
                    aria-label={t('navigation.scrollToTop')}
                  >
                    <Logo size={40} className="ml-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <LanguageSwitcher variant="ghost" compact />
                    <ModeToggle variant="ghost" compact />
                    {isAuthenticated && user ? (
                      <>
                        <Button variant="ghost" size="icon" asChild className="cursor-pointer h-8 w-8">
                          <Link href="/dashboard" aria-label={t('navigation.openDashboard')} onClick={() => setIsOpen(false)}>
                            <LayoutDashboard className="size-4" />
                          </Link>
                        </Button>
                        <UserAccountMenu variant="navbar" user={user} onNavigate={() => setIsOpen(false)} />
                      </>
                    ) : (
                      <Button variant="ghost" size="icon" asChild className="cursor-pointer h-8 w-8">
                        <Link href="/dashboard" aria-label={t('navigation.openDashboard')} onClick={() => setIsOpen(false)}>
                          <LayoutDashboard className="size-4" />
                        </Link>
                      </Button>
                    )}
                  </div>
                </div>
              </SheetHeader>

              {/* Navigation Links */}
              <div className="flex-1 overflow-y-auto">
                <nav className="p-6 space-y-1">
                  {navigationItems.map((item) => (
                    <Link
                      key={item.href}
                      href={resolveMarketingHref(pathname, item.href)}
                      className={cn(siteChromeTextVariants({ role: 'mobilePrimary' }), 'flex items-center px-4 py-3 rounded-lg transition-colors hover:bg-accent hover:text-accent-foreground cursor-pointer')}
                      onClick={(e) => {
                        setIsOpen(false)
                        const resolvedHref = resolveMarketingHref(pathname, item.href)

                        if (shouldSmoothScrollToSection(pathname, resolvedHref)) {
                          e.preventDefault()
                          setTimeout(() => smoothScrollTo(resolvedHref), 100)
                        }
                      }}
                    >
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>

              {/* Footer Actions */}
              {!isAuthenticated ? (
                <div className="border-t p-6 space-y-4">

                  {/* Primary Actions */}
                  <div className="space-y-3">
                    <Button asChild size="lg" className="w-full cursor-pointer" >
                      <Link href="/sign-up">{t('navigation.getStarted')}</Link>
                    </Button>
                  </div>
                </div>
              ) : null}
            </div>
          </SheetContent>
        </Sheet>
      </div>
      </div>
    </header>
  )
}
