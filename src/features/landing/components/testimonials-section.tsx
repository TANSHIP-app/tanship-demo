"use client"

import { Card, CardContent } from '@/components/ui/card'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Marquee } from '@/components/magicui/marquee'
import { ClientTweetCard } from '@/components/magicui/client-tweet-card'
import { Reveal } from '@/components/reveal'
import { landingPageTextVariants } from '@/features/landing/lib/landing-page-typography'
import { typographyVariants } from '@/lib/typography'
import { useTranslation } from 'react-i18next'
const enableTwitter = import.meta.env.VITE_ENABLE_TWITTER_TESTIMONIALS === 'true'

const tweetIds: string[] = (import.meta.env.VITE_TESTIMONIAL_TWEET_IDS ?? '')
  .split(',')
  .map((id: string) => id.trim())
  .filter(Boolean)

const testimonialMeta = [
  { id: 'alexandra-mitchell', name: 'Alexandra Mitchell', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-1' },
  { id: 'james-thompson', name: 'James Thompson', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-1' },
  { id: 'priya-sharma', name: 'Priya Sharma', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-2' },
  { id: 'robert-kim', name: 'Robert Kim', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-2' },
  { id: 'maria-santos', name: 'Maria Santos', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-3' },
  { id: 'thomas-anderson', name: 'Thomas Anderson', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-3' },
  { id: 'lisa-chang', name: 'Lisa Chang', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-4' },
  { id: 'michael-foster', name: 'Michael Foster', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-4' },
  { id: 'sophie-laurent', name: 'Sophie Laurent', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-5' },
  { id: 'daniel-wilson', name: 'Daniel Wilson', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-5' },
  { id: 'natasha-petrov', name: 'Natasha Petrov', image: 'https://notion-avatars.netlify.app/api/avatar?preset=female-6' },
  { id: 'carlos-rivera', name: 'Carlos Rivera', image: 'https://notion-avatars.netlify.app/api/avatar?preset=male-6' },
] as const

type Testimonial = (typeof testimonialMeta)[number]

const firstRow = testimonialMeta.slice(0, testimonialMeta.length / 2)
const secondRow = testimonialMeta.slice(testimonialMeta.length / 2)

const firstTweetRow = tweetIds.slice(0, Math.ceil(tweetIds.length / 2))
const secondTweetRow = tweetIds.slice(Math.ceil(tweetIds.length / 2))

function ReviewCard({ testimonial }: { testimonial: Testimonial }) {
  const { t } = useTranslation('landing')
  const role = t(`testimonials.items.${testimonial.id}.role`)
  const quote = t(`testimonials.items.${testimonial.id}.quote`)
  return (
    <Card className="w-80 shrink-0 shadow-none">
      <CardContent>
        <div className="flex items-start gap-4">
          <Avatar className="bg-muted size-12 shrink-0">
            <AvatarImage
              alt={testimonial.name}
              src={testimonial.image}
              loading="lazy"
              width="120"
              height="120"
            />
            <AvatarFallback>
              {testimonial.name
                .split(' ')
                .map(n => n[0])
                .join('')}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className={typographyVariants({ role: 'body', className: 'font-medium leading-6' })}>{testimonial.name}</h3>
            <span className={typographyVariants({ role: 'supporting', className: 'block leading-5 tracking-wide' })}>
              {role}
            </span>
          </div>
        </div>

        <blockquote className="mt-4">
          <p className={typographyVariants({ role: 'supporting', className: 'line-clamp-4 leading-relaxed text-foreground' })}>{quote}</p>
        </blockquote>
      </CardContent>
    </Card>
  )
}

function TweetReviewCard({ id }: { id: string }) {
  return (
    <div className="relative h-64 w-80 shrink-0 overflow-hidden rounded-xl [&_[class*='max-w-lg']]:h-full [&_img]:!max-h-24 [&_video]:!max-h-24">
      <ClientTweetCard id={id} className="h-full w-full" />
      <div className="from-card pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t" />
    </div>
  )
}

export function TestimonialsSection() {
  const { t } = useTranslation('landing')
  return (
    <section id="testimonials" className="py-24 sm:py-32 bg-muted/40">
      <div className="container mx-auto px-8 sm:px-6">
        {/* Section Header */}
        <Reveal>
          <div className="mx-auto max-w-2xl text-center mb-16">
            <Badge variant="outline" className="mb-4">{t('testimonials.badge')}</Badge>
            <h2 className={landingPageTextVariants({ role: 'sectionTitle', className: 'mb-4' })}>
              {t('testimonials.title')}
            </h2>
            <p className={landingPageTextVariants({ role: 'sectionLead' })}>
              {t('testimonials.description')}
            </p>
          </div>
        </Reveal>

        {/* Testimonials Marquee */}
        <Reveal className="relative flex w-full flex-col items-center justify-center gap-4 overflow-hidden">
          {enableTwitter ? (
            <>
              <Marquee pauseOnHover className="[--duration:40s]">
                {firstTweetRow.map(id => (
                  <TweetReviewCard key={id} id={id} />
                ))}
              </Marquee>
              {secondTweetRow.length > 0 && (
                <Marquee reverse pauseOnHover className="[--duration:40s]">
                  {secondTweetRow.map(id => (
                    <TweetReviewCard key={id} id={id} />
                  ))}
                </Marquee>
              )}
            </>
          ) : (
            <>
              <Marquee pauseOnHover className="[--duration:40s]">
                {firstRow.map((testimonial, index) => (
                  <ReviewCard key={index} testimonial={testimonial} />
                ))}
              </Marquee>
              <Marquee reverse pauseOnHover className="[--duration:40s]">
                {secondRow.map((testimonial, index) => (
                  <ReviewCard key={index} testimonial={testimonial} />
                ))}
              </Marquee>
            </>
          )}
          <div className="from-background pointer-events-none absolute inset-y-0 left-0 w-1/6 bg-gradient-to-r" />
          <div className="from-background pointer-events-none absolute inset-y-0 right-0 w-1/6 bg-gradient-to-l" />
        </Reveal>
      </div>
    </section>
  )
}
