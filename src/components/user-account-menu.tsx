"use client"

import { Banknote, EllipsisVertical, LogOut } from "lucide-react"
import { type ReactElement } from "react"
import { useTranslation } from "react-i18next"

import { PaidUserAvatar } from "@/components/paid-user-avatar"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  useSidebar,
} from "@/components/ui/sidebar"
import { showDemoAction } from "@/lib/demo-action"
import type { PaymentMembershipSummary } from "@/data/demo-data"

export type UserAccountMenuUser = {
  name: string
  email: string
  image?: string | null
  membership: PaymentMembershipSummary
}

type UserAccountMenuProps =
  | {
      variant: "navbar"
      user: UserAccountMenuUser
      onNavigate?: () => void
    }
  | {
      variant: "sidebar"
      user: UserAccountMenuUser
      onNavigate?: never
    }

export function UserAccountMenu(props: UserAccountMenuProps) {
  const { t } = useTranslation("common")

  if (props.variant === "sidebar") {
    return <SidebarUserAccountMenu user={props.user} />
  }

  return (
    <AccountDropdown
      user={props.user}
      trigger={
        <button
          type="button"
          className="inline-flex size-9 cursor-pointer items-center justify-center rounded-full border border-transparent outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"
          aria-label={t("userMenu.open")}
        >
          <PaidUserAvatar
            user={{ name: props.user.name, image: props.user.image }}
            membership={props.user.membership}
          />
        </button>
      }
      contentClassName="min-w-56 rounded-lg"
      signOutBehavior="reload"
      onNavigate={props.onNavigate}
    />
  )
}

function SidebarUserAccountMenu({ user }: { user: UserAccountMenuUser }) {
  const { isMobile } = useSidebar()

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <AccountDropdown
          user={user}
          trigger={
            <SidebarMenuButton
              size="lg"
              className="cursor-pointer data-[state=open]:bg-sidebar-accent data-[state=open]:text-sidebar-accent-foreground"
            >
              <PaidUserAvatar
                user={{ name: user.name, image: user.image }}
                membership={user.membership}
              />
              <div className="grid min-w-0 flex-1 text-left text-sm leading-tight">
                <span className="truncate font-medium">{user.name}</span>
                <span className="truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
              </div>
              <EllipsisVertical className="ml-auto size-4" />
            </SidebarMenuButton>
          }
          contentClassName="w-(--radix-dropdown-menu-trigger-width) min-w-56 rounded-lg"
          side={isMobile ? "bottom" : "right"}
          signOutBehavior="home"
        />
      </SidebarMenuItem>
    </SidebarMenu>
  )
}

function AccountDropdown({
  user,
  trigger,
  contentClassName,
  side = "bottom",
  signOutBehavior: _signOutBehavior,
  onNavigate,
}: {
  user: UserAccountMenuUser
  trigger: ReactElement
  contentClassName: string
  side?: "bottom" | "right"
  signOutBehavior: "home" | "reload"
  onNavigate?: () => void
}) {
  const { t } = useTranslation("common")
  const membershipLabel =
    user.membership.tier === "lifetime"
      ? t("userMenu.membership.lifetime")
      : user.membership.tier === "pro"
        ? t("userMenu.membership.pro")
        : null

  const handleSignOut = () => {
    onNavigate?.()
    showDemoAction(t("demo.actionUnavailable"))
  }

  const handleManageBilling = () => {
    onNavigate?.()
    showDemoAction(t("demo.actionUnavailable"))
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{trigger}</DropdownMenuTrigger>
      <DropdownMenuContent
        align="end"
        side={side}
        sideOffset={4}
        className={contentClassName}
      >
        <DropdownMenuLabel className="p-0 font-normal">
          <div className="flex items-center gap-3 px-2 py-1.5 text-left">
            <PaidUserAvatar
              user={{ name: user.name, image: user.image }}
              membership={user.membership}
              size="md"
            />
            <div className="grid min-w-0 flex-1 text-sm leading-tight">
              <span className="truncate font-medium">{user.name}</span>
              <div className="flex min-w-0 items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-xs text-muted-foreground">
                  {user.email}
                </span>
                {membershipLabel ? (
                  <Badge variant="secondary" className="shrink-0 text-[11px]">
                    {membershipLabel}
                  </Badge>
                ) : null}
              </div>
            </div>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {user.membership.hasPaidAccess ? (
          <>
            <DropdownMenuItem
              className="cursor-pointer"
              onSelect={handleManageBilling}
            >
              <Banknote />
              {t("userMenu.billingPortal")}
            </DropdownMenuItem>
            <DropdownMenuSeparator />
          </>
        ) : null}
        <DropdownMenuItem className="cursor-pointer" onSelect={handleSignOut}>
          <LogOut />
          {t("userMenu.signOut")}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
