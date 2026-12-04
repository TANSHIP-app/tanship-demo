"use client"

import * as React from "react"
import { LayoutDashboard } from "lucide-react"
import { useTranslation } from "react-i18next"

import { AppLink } from "@/components/app-link"
import { Logo } from "@/components/logo"
import { SidebarNotification } from "@/components/sidebar-notification"
import { UserAccountMenu } from "@/components/user-account-menu"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { useCurrentUser } from "@/hooks/use-current-user"
import { cn } from "@/lib/utils"
import { typographyVariants } from "@/lib/typography"

function SidebarNavigation() {
  const { t } = useTranslation("dashboard")
  const { isMobile, setOpenMobile, state } = useSidebar()
  const collapsed = state === 'collapsed'
  const { data: session, user: currentUser } = useCurrentUser()
  const user = {
    name: currentUser?.displayName || "TANSHIP Demo",
    email: currentUser?.email || "",
    image: currentUser?.displayImage || "",
    membership: session?.membership ?? {
      tier: 'free',
      hasPaidAccess: false,
      showRing: false,
      showCrown: false,
    },
  }

  const closeMobileSidebar = () => {
    if (isMobile) setOpenMobile(false)
  }

  return (
    <>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              asChild
              size="lg"
              className="cursor-pointer"
            >
              <AppLink href="/dashboard" onClick={closeMobileSidebar}>
                <div className={cn(
                  "flex shrink-0 items-center justify-center rounded-md bg-primary/10",
                  collapsed ? "size-8" : "h-10 w-10"
                )}>
                  <Logo size={collapsed ? 28 : 40} />
                </div>
                <div className="grid min-w-0 flex-1 text-left leading-tight">
                  <span className="truncate font-black text-lg">TANSHIP Demo</span>
                  <span className={typographyVariants({ role: 'caption', className: 'truncate leading-tight' })}>
                    {t("sidebar.subtitle")}
                  </span>
                </div>
              </AppLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton asChild isActive tooltip={t("overview.title")}>
              <AppLink href="/dashboard" onClick={closeMobileSidebar}>
                <LayoutDashboard />
                <span>{t("overview.title")}</span>
              </AppLink>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <SidebarNotification />
        <UserAccountMenu variant="sidebar" user={user} />
      </SidebarFooter>
    </>
  )
}

export function AppSidebar(props: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar {...props}>
      <SidebarNavigation />
    </Sidebar>
  )
}
