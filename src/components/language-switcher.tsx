"use client"

import { Languages } from "lucide-react"
import { useTranslation } from 'react-i18next'

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { SupportedLocale } from '@/i18n/locales'
import { localizePublicHref } from '@/i18n/public-url'
import { cn } from "@/lib/utils"

interface LanguageSwitcherProps {
  variant?: "outline" | "ghost" | "default"
  compact?: boolean
  navigate?: (href: string) => void
}

function navigateDocument(href: string) {
  window.location.assign(href)
}

export function LanguageSwitcher({
  variant = "outline",
  compact = false,
  navigate = navigateDocument,
}: LanguageSwitcherProps) {
  const { i18n, t } = useTranslation('common')
  const locale: SupportedLocale = i18n.resolvedLanguage === 'zh' ? 'zh' : 'en'

  const changeLocale = (value: string) => {
    const nextLocale = value as SupportedLocale

    if (nextLocale !== locale) {
      const currentHref = `${window.location.pathname}${window.location.search}${window.location.hash}`
      navigate(localizePublicHref(currentHref, nextLocale))
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label={t('language.label')}
          variant={variant}
          className={cn("cursor-pointer", compact && "size-8")}
          size="icon"
        >
          <Languages />
          <span className="sr-only">{t('language.label')}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="min-w-32">
        <DropdownMenuRadioGroup
          value={locale}
          onValueChange={changeLocale}
        >
          <DropdownMenuRadioItem className="cursor-pointer" value="en">
            {t('language.english')}
          </DropdownMenuRadioItem>
          <DropdownMenuRadioItem className="cursor-pointer" value="zh">
            {t('language.chinese')}
          </DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
