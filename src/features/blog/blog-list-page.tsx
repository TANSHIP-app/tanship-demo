"use client"

import { Badge } from "@/components/ui/badge"
import {
  Empty,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"
import {
  PUBLIC_PAGE_HEADER_TOP_SPACING_CLASS,
  PUBLIC_PAGE_HEADER_WIDTH_CLASS,
  publicPageTextVariants,
} from "@/components/landing/public-page-typography"
import { Reveal } from "@/components/reveal"
import { LandingFooter } from "@/features/landing/components/footer"
import { LandingNavbar } from "@/features/landing/components/navbar"
import { PageBreadcrumb } from "@/features/landing/components/page-breadcrumb"
import { Newspaper } from "lucide-react"
import { useTranslation } from "react-i18next"

export function BlogListPage() {
  const { t } = useTranslation("landing")

  return (
    <div className="min-h-screen bg-background">
      <LandingNavbar />
      <main>
        <PageBreadcrumb
          items={[{ label: t("navigation.home"), href: "/" }, { label: t("navigation.blog") }]}
        />
        <section className={`${PUBLIC_PAGE_HEADER_TOP_SPACING_CLASS} pb-16 sm:pb-20`}>
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <Reveal>
              <div className={`${PUBLIC_PAGE_HEADER_WIDTH_CLASS} text-center mb-10`}>
                <Badge variant="outline" className="mb-4">
                  {t("blog.badge")}
                </Badge>
                <h1 className={publicPageTextVariants({ role: "title", className: "mb-4" })}>
                  {t("blog.pageTitle")}
                </h1>
                <p className={publicPageTextVariants({ role: "lead" })}>
                  {t("blog.pageDescription")}
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <Empty className="mx-auto min-h-64 max-w-3xl border">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <Newspaper />
                  </EmptyMedia>
                  <EmptyTitle>{t("blog.emptyTitle")}</EmptyTitle>
                  <EmptyDescription>{t("blog.emptyDescription")}</EmptyDescription>
                </EmptyHeader>
              </Empty>
            </Reveal>
          </div>
        </section>
      </main>
      <LandingFooter />
    </div>
  )
}
