"use client"

import { useRef, useEffect, useState } from "react"
import { useScroll } from "motion/react"

import { UiStage } from "@/features/landing/hero-showcase/components/ui-stage"
import type { HeroShowcaseMessages } from "@/features/landing/hero-showcase/messages"
import { LandingHeroIntro } from "@/features/landing/components/hero-intro"
import { landingPageTextVariants } from "@/features/landing/lib/landing-page-typography"

type HeroStoryProps = {
  messages: HeroShowcaseMessages
}

function StoryCopy({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[42rem] flex-col items-center px-6 text-center lg:mx-0 lg:w-auto lg:max-w-none lg:items-start lg:px-0 lg:text-left">
      {children}
    </div>
  )
}

function DesktopUiStage({
  messages,
  storyRef,
}: {
  messages: HeroShowcaseMessages
  storyRef: React.RefObject<HTMLElement | null>
}) {
  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  })

  return (
    <div className="invisible sticky top-16 z-10 hidden h-[40rem] shrink overflow-x-hidden overflow-y-clip py-16 lg:visible lg:-translate-x-8 lg:flex lg:w-auto">
      <UiStage messages={messages} progress={scrollYProgress} />
    </div>
  )
}

export function HeroStory({ messages }: HeroStoryProps) {
  const storyRef = useRef<HTMLElement>(null)
  const [isDesktop, setIsDesktop] = useState(false)

  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1024px)")
    setIsDesktop(mql.matches)
    const handler = (e: MediaQueryListEvent) => setIsDesktop(e.matches)
    mql.addEventListener("change", handler)
    return () => mql.removeEventListener("change", handler)
  }, [])

  return (
    <section
      ref={storyRef}
      className="container relative mx-auto lg:flex lg:items-start lg:justify-between"
    >
      <div className="relative z-10 min-w-0 shrink lg:w-1/2">
        <div className="flex items-center justify-center py-10 lg:min-h-[calc(100svh-4rem)] lg:justify-start lg:pl-8">
          <LandingHeroIntro />
        </div>

        <div className="hidden h-[20svh] lg:block" />

        <div>
          <div className="flex items-start py-10 lg:min-h-[60svh] lg:pt-10 lg:px-8">
            <StoryCopy>
              <h2 className={landingPageTextVariants({ role: "sectionTitle" })}>
                <span className="block">{messages.hero.problemTitleLineOne}</span>
                {" "}
                <span className="block text-[var(--brand-pink)]">
                  {messages.hero.problemTitleLineTwo}
                </span>
              </h2>
              <p
                className={landingPageTextVariants({
                  role: "heroLead",
                  className: "mt-10 max-w-[42rem]",
                })}
              >
                {messages.hero.problemDescriptionLineOne} {messages.hero.problemDescriptionLineTwo}
              </p>
            </StoryCopy>
          </div>

          <div className="relative lg:h-[300svh]">
            <div className="py-10 lg:py-0 lg:sticky lg:top-[30svh] lg:px-8">
              <div className="lg:-translate-y-[8svh]">
                <StoryCopy>
                  <h2 className={landingPageTextVariants({ role: "sectionTitle" })}>
                    <span className="block">{messages.hero.utilityTitlePrefix}</span>
                    <span className="block text-[var(--brand-pink)]">
                      <strong className="font-semibold">{messages.hero.utilityTitleAccent}</strong>{" "}
                      {messages.hero.utilityTitleSuffix}
                    </span>
                  </h2>
                  <p
                    className={landingPageTextVariants({
                      role: "heroLead",
                      className: "mt-10",
                    })}
                  >
                    {messages.hero.utilityDescriptionLineOne}
                    <br />
                    {messages.hero.utilityDescriptionLineTwo}
                  </p>
                </StoryCopy>
              </div>
            </div>
          </div>

        </div>
      </div>

      {isDesktop ? (
        <DesktopUiStage messages={messages} storyRef={storyRef} />
      ) : null}
    </section>
  )
}
