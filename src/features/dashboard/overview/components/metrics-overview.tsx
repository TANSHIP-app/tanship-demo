"use client"

import { 
  TrendingUp, 
  TrendingDown, 
  DollarSign, 
  Users, 
  ShoppingCart, 
  BarChart3 
} from "lucide-react"
import { Card, CardAction, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useTranslation } from "react-i18next"
import { typographyVariants } from "@/lib/typography"

const metrics = [
  {
    id: "revenue",
    value: "$54,230",
    change: "+12%",
    trend: "up",
    icon: DollarSign,
  },
  {
    id: "customers",
    value: "2,350",
    change: "+5.2%", 
    trend: "up",
    icon: Users,
  },
  {
    id: "orders",
    value: "1,247",
    change: "-2.1%",
    trend: "down", 
    icon: ShoppingCart,
  },
  {
    id: "conversion",
    value: "3.24%",
    change: "+8.3%",
    trend: "up",
    icon: BarChart3,
  },
] as const

export function MetricsOverview() {
  const { t } = useTranslation("dashboard")

  return (
    <div className="*:data-[slot=card]:from-primary/5 *:data-[slot=card]:to-card dark:*:data-[slot=card]:bg-card *:data-[slot=card]:bg-gradient-to-t *:data-[slot=card]:shadow-xs grid gap-4 sm:grid-cols-2 @5xl:grid-cols-4">
      {metrics.map((metric) => {
        const TrendIcon = metric.trend === "up" ? TrendingUp : TrendingDown
        
        return (
          <Card key={metric.id} className=" cursor-pointer">
            <CardHeader>
              <CardDescription>{t(`overview.metrics.${metric.id}.title`)}</CardDescription>
              <CardTitle className="text-2xl font-semibold tabular-nums @[250px]/card:text-3xl">
                {metric.value}
              </CardTitle>
              <CardAction>
                <Badge variant="outline">
                  <TrendIcon className="h-4 w-4" />
                  {metric.change}
                </Badge>
              </CardAction>
            </CardHeader>
            <CardFooter className="flex-col items-start gap-1.5">
              <div className={typographyVariants({ role: "label", className: "line-clamp-1 flex gap-2" })}>
                {t(`overview.metrics.${metric.id}.footer`)} <TrendIcon className="size-4" />
              </div>
              <div className={typographyVariants({ role: "supporting" })}>
                {t(`overview.metrics.${metric.id}.subfooter`)}
              </div>
            </CardFooter>
          </Card>
        )
      })}
    </div>
  )
}
