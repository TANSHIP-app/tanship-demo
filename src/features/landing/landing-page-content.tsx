"use client"

import { LandingNavbar } from './components/navbar'
import { LogoCarousel } from './components/logo-carousel'
import { FeaturesSection } from './components/features-section'
import { TestimonialsSection } from './components/testimonials-section'
import { PricingSection } from './components/pricing-section'
import { CTASection } from './components/cta-section'
import { FaqSection } from './components/faq-section'
import { LandingFooter } from './components/footer'
import { AboutSection } from './components/about-section'
import { HeroShowcase } from '@/features/landing/hero-showcase/showcase'

export function LandingPageContent() {
  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Navigation */}
      <LandingNavbar />

      {/* Main Content */}
      <main>
        <HeroShowcase />

        <LogoCarousel />
        <AboutSection />
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
        <FaqSection />
        <CTASection />
      </main>

      {/* Footer */}
      <LandingFooter />
    </div>
  )
}
