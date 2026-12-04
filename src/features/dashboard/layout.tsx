"use client";

import React from "react";
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarProvider, SidebarInset } from "@/components/ui/sidebar";
import { useSidebarConfig } from "@/hooks/use-sidebar-config";
import { useServerPreferences } from "@/contexts/server-preferences-context";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { config } = useSidebarConfig();
  const preferences = useServerPreferences();

  return (
    <SidebarProvider
      defaultOpen={preferences.sidebarState ?? true}
      style={{
        "--sidebar-width": "16rem",
        "--sidebar-width-icon": "3rem",
        "--header-height": "calc(var(--spacing) * 14)",
      } as React.CSSProperties}
      className=""
    >
      {config.side === "left" ? (
        <>
          <AppSidebar
            variant={config.variant}
            collapsible={config.collapsible}
            side={config.side}
          />
          <SidebarInset data-variant={config.variant} data-side={config.side}>
            <SiteHeader />
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <div className="@container/main flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden py-4 md:gap-6 md:py-6">
                  {children}
                </div>
              </div>
            </div>
          </SidebarInset>
        </>
      ) : (
        <>
          <SidebarInset data-variant={config.variant} data-side={config.side}>
            <SiteHeader />
            <div className="flex min-h-0 flex-1 flex-col overflow-hidden">
              <div className="@container/main flex min-h-0 flex-1 flex-col gap-2 overflow-hidden">
                <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-hidden py-4 md:gap-6 md:py-6">
                  {children}
                </div>
              </div>
            </div>
          </SidebarInset>
          <AppSidebar
            variant={config.variant}
            collapsible={config.collapsible}
            side={config.side}
          />
        </>
      )}
    </SidebarProvider>
  );
}
