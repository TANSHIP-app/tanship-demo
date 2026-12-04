"use client"

import { cn } from "@/lib/utils"

interface LoadingSpinnerProps {
  className?: string
  inline?: boolean
  size?: "sm" | "md" | "lg"
}

export function LoadingSpinner({ className, inline = false, size = "md" }: LoadingSpinnerProps) {
  const Root = inline ? "span" : "div"
  const sizeClasses = {
    sm: "h-4 w-4",
    md: "h-8 w-8", 
    lg: "h-12 w-12"
  }

  return (
    <Root
      className={cn(
        "flex items-center justify-center",
        inline ? "min-h-0" : "min-h-[200px]",
      )}
      data-loading-spinner={inline ? "inline" : "page"}
    >
      <div
        aria-hidden="true"
        className={cn(
          "animate-spin rounded-full border-b-2 border-primary",
          sizeClasses[size],
          className
        )}
      />
    </Root>
  )
}
