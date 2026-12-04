"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { typographyVariants } from "@/lib/typography"

export function SidebarNotification() {
  const { t } = useTranslation("dashboard")
  const [isVisible, setIsVisible] = React.useState(true)

  if (!isVisible) return null

  return (
    <Card className="mb-3 py-0 border-border bg-muted">
      <CardContent className="p-4 relative">
        <Button
          variant="ghost"
          size="sm"
          className="absolute top-2 right-2 h-6 w-6 p-0 hover:bg-accent"
          onClick={() => setIsVisible(false)}
        >
          <X className="h-3 w-3" />
          <span className="sr-only">{t("sidebar.notification.close")}</span>
        </Button>
        
        <div className="pr-6">
          <h3 className={typographyVariants({ role: 'label', className: 'mb-2 mt-1 font-semibold' })}>
            {t("sidebar.notification.welcome")}{" "}
            <span>TANSHIP Demo</span>
          </h3>
          <p className={typographyVariants({ role: 'supporting', className: 'leading-relaxed' })}>
            {t("sidebar.notification.description")}
          </p>
        </div>
      </CardContent>
    </Card>
  )
}
