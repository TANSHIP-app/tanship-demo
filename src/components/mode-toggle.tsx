"use client"

import * as React from "react"
import { useTranslation } from "react-i18next"
import { Monitor, Moon, Sun } from "lucide-react"

import { Button } from "@/components/ui/button"
import { type ThemeMode } from "@/config/global-theme-defaults"
import { useTheme } from "@/hooks/use-theme"
import { useCircularTransition } from "@/hooks/use-circular-transition"
import { cn } from "@/lib/utils"
import "./theme-customizer/circular-transition.css"

interface ModeToggleProps {
  variant?: "outline" | "ghost" | "default"
  compact?: boolean
}

const NEXT_THEME_MODE: Record<ThemeMode, ThemeMode> = {
  light: "dark",
  dark: "system",
  system: "light",
}

const THEME_MODE_LABEL_KEYS = {
  light: "customizer.light",
  dark: "customizer.dark",
  system: "customizer.system",
} as const

export function ModeToggle({
  variant = "outline",
  compact = false,
}: ModeToggleProps) {
  const { t } = useTranslation("common")
  const { theme, setTheme } = useTheme()
  const { startTransition } = useCircularTransition()
  const nextTheme = NEXT_THEME_MODE[theme]
  const modeDescription = t("theme.cycleMode", {
    current: t(THEME_MODE_LABEL_KEYS[theme]),
    next: t(THEME_MODE_LABEL_KEYS[nextTheme]),
  })

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    startTransition(
      { x: event.clientX, y: event.clientY },
      () => setTheme(nextTheme),
    )
  }

  return (
    <Button
      variant={variant}
      size="icon"
      onClick={handleToggle}
      aria-label={modeDescription}
      title={modeDescription}
      className={cn(
        "cursor-pointer mode-toggle-button relative overflow-hidden",
        compact && "size-8",
      )}
    >
      {theme === "light" ? (
        <Sun />
      ) : theme === "dark" ? (
        <Moon />
      ) : (
        <Monitor />
      )}
    </Button>
  )
}
