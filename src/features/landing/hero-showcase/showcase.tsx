"use client"

import { HeroStory } from '@/features/landing/hero-showcase/components/hero-story'
import { useHeroShowcaseMessages } from '@/features/landing/hero-showcase/messages'

export function HeroShowcase() {
  const messages = useHeroShowcaseMessages()

  return (
    <div className="hero-showcase min-h-screen overflow-x-clip bg-background text-foreground">
      <HeroStory messages={messages} />
    </div>
  )
}
