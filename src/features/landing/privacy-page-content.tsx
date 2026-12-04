"use client"

import { Fragment } from 'react'
import { useTranslation } from 'react-i18next'
import { ArticleContent } from '@/components/article-content'
import { AppLink } from '@/components/app-link'
import { PUBLIC_PAGE_HEADER_TOP_SPACING_CLASS } from '@/components/landing/public-page-typography'
import { Badge } from '@/components/ui/badge'
import { LandingFooter } from './components/footer'
import { LandingNavbar } from './components/navbar'
import { PageBreadcrumb } from './components/page-breadcrumb'
import { formatDate, getSupportedLocale } from '@/i18n/format'

interface PageSection {
  readonly heading: string
  readonly body: readonly string[]
  readonly list?: readonly string[]
  readonly subSections?: readonly PageSection[]
  readonly footerBody?: readonly string[]
  readonly linkHref?: string
}

function renderLinkParagraph(text: string, linkHref: string | undefined, i: number) {
  const match = text.match(/<link>(.*?)<\/link>/)
  if (!match || !linkHref) return <p key={i}>{text}</p>
  const parts = text.split(/<link>.*?<\/link>/)
  return (
    <p key={i}>
      {parts[0]}
      <AppLink href={linkHref}>{match[1]}</AppLink>
      {parts[1]}
    </p>
  )
}

function SectionRenderer({ section }: { section: PageSection }) {
  return (
    <Fragment>
      <h2>{section.heading}</h2>
      {section.body.map((p, i) =>
        section.linkHref ? renderLinkParagraph(p, section.linkHref, i) : <p key={i}>{p}</p>
      )}
      {section.list && (
        <ul>
          {section.list.map((item, i) => <li key={i}>{item}</li>)}
        </ul>
      )}
      {section.subSections?.map((sub) => (
        <Fragment key={sub.heading}>
          <h3>{sub.heading}</h3>
          {sub.body.map((p, i) =>
            sub.linkHref ? renderLinkParagraph(p, sub.linkHref, i) : <p key={i}>{p}</p>
          )}
        </Fragment>
      ))}
      {section.footerBody?.map((p, i) => <p key={i}>{p}</p>)}
    </Fragment>
  )
}

export function PrivacyPage() {
  const { t, i18n } = useTranslation('landing')
  const locale = getSupportedLocale(i18n.resolvedLanguage)
  const updatedDate = formatDate('2026-07-22T00:00:00.000Z', locale, {
    timeZone: 'UTC', year: 'numeric', month: 'long', day: 'numeric',
  })
  const sections = t('pages.privacy.sections', { returnObjects: true }) as readonly PageSection[]

  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />

      <main>
        <PageBreadcrumb
          items={[{ label: t('pages.breadcrumbs.home'), href: '/' }, { label: t('pages.breadcrumbs.privacy') }]}
        />

        <div className={`max-w-5xl mx-auto px-6 lg:px-10 ${PUBLIC_PAGE_HEADER_TOP_SPACING_CLASS} pb-16`}>
          <ArticleContent>
            <div className="text-center">
              <Badge variant="outline" className="mb-4">{t('pages.privacy.badge')}</Badge>
              <h1>{t('pages.privacy.title')}</h1>
              <p className="text-muted-foreground">
                {t('pages.privacy.updated', { date: updatedDate })}
              </p>
            </div>

            <section>
              {sections.map((section) => (
                <SectionRenderer key={section.heading} section={section} />
              ))}
            </section>
          </ArticleContent>
        </div>
      </main>

      <LandingFooter />
    </div>
  )
}
