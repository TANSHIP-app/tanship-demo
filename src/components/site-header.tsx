import { useTranslation } from "react-i18next"
import { House } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"
import { ModeToggle } from "@/components/mode-toggle"
import { LanguageSwitcher } from "@/components/language-switcher"
import { AppLink } from "@/components/app-link"

export function SiteHeader() {
  const { t } = useTranslation("common")

  return (
    <header className="flex h-(--header-height) shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 py-3 lg:gap-2 lg:px-6">
        <SidebarTrigger className="-ml-1" />
        <Separator
          orientation="vertical"
          className="mx-2 data-[orientation=vertical]:h-4"
        />
        <div className="ml-auto flex items-center gap-2">
          <LanguageSwitcher variant="ghost" />
          <ModeToggle variant="ghost" />
          <Button variant="ghost" asChild size="icon">
            <AppLink href="/">
              <House />
              <span className="sr-only">{t("navigation.home")}</span>
            </AppLink>
          </Button>
        </div>
      </div>
    </header>
  )
}
