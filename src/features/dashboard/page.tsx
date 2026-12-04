"use client"

import DashboardOverview from "./overview/page"
import DashboardLayout from "./layout"

export default function DashboardPage() {
  return (
    <DashboardLayout>
      <DashboardOverview />
    </DashboardLayout>
  )
}
