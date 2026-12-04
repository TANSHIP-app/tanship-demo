import * as React from "react"
import { useTranslation } from "react-i18next"

interface LogoProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  size?: number
}

export function Logo({
  size = 24,
  className,
  ...props
}: LogoProps) {
  const { t } = useTranslation("common")
  const alt = props.alt ?? t("logoAlt")
  return (
    <span
      className="inline-block"
      style={{ height: size }}
    >
      <img
        src="/logo/logo-color-day.webp"
        alt={alt}
        className={`h-full w-auto dark:hidden ${className ?? ""}`}
        loading="eager"
        {...props}
      />
      <img
        src="/logo/logo-color-night.webp"
        alt={alt}
        className={`h-full w-auto hidden dark:inline ${className ?? ""}`}
        loading="eager"
        {...props}
      />
    </span>
  )
}
