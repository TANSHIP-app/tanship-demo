"use client"

import { useState } from "react"
import { Calendar, Clock, RefreshCw, Filter } from "lucide-react"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Separator } from "@/components/ui/separator"
import { useTranslation } from "react-i18next"
import { formatDate, getSupportedLocale } from "@/i18n/format"

export function DashboardHeader() {
  const { t, i18n } = useTranslation("dashboard")
  const [dateRange, setDateRange] = useState("30d")
  const lastUpdated = formatDate(new Date(), getSupportedLocale(i18n.resolvedLanguage), { dateStyle: "medium", timeStyle: "short" })

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-3xl font-bold">{t("overview.title")}</CardTitle>
            <CardDescription className="text-base mt-2">
              {t("overview.header.description")}
            </CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Badge variant="outline" className="cursor-pointer">
              <Clock className="h-3 w-3 mr-1" />
              {t("overview.header.liveData")}
            </Badge>
            <Button variant="outline" size="sm" className="cursor-pointer">
              <RefreshCw className="h-4 w-4 mr-2" />
              {t("overview.header.refresh")}
            </Button>
          </div>
        </div>
        
        <Separator className="my-4" />
        
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">{t("overview.header.dateRange")}</span>
              <Select value={dateRange} onValueChange={setDateRange}>
                <SelectTrigger className="w-40 cursor-pointer">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="7d" className="cursor-pointer">{t("overview.header.ranges.days7")}</SelectItem>
                  <SelectItem value="30d" className="cursor-pointer">{t("overview.header.ranges.days30")}</SelectItem>
                  <SelectItem value="90d" className="cursor-pointer">{t("overview.header.ranges.days90")}</SelectItem>
                  <SelectItem value="1y" className="cursor-pointer">{t("overview.header.ranges.year1")}</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <Button variant="outline" size="sm" className="cursor-pointer">
              <Filter className="h-4 w-4 mr-2" />
              {t("overview.header.filters")}
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            {t("overview.header.lastUpdated", { date: lastUpdated })}
          </div>
        </div>
      </CardHeader>
    </Card>
  )
}
