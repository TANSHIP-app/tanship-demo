import { ArrowLeft } from "lucide-react"
import { useTranslation } from "react-i18next"

import { AppLink } from "@/components/app-link"
import { Logo } from "@/components/logo"
import { typographyVariants } from "@/lib/typography"

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const { t } = useTranslation("auth")

  return (
    <div className="bg-muted flex min-h-svh flex-col items-center justify-center gap-6 p-6 md:p-10 relative">
      <button
        type="button"
        onClick={() => window.history.back()}
        className={typographyVariants({
          role: 'label',
          className: 'absolute top-4 left-4 inline-flex items-center gap-1.5 text-muted-foreground hover:text-foreground transition-colors',
        })}
        aria-label={t("shared.back")}
      >
        <ArrowLeft className="size-4" />
        {t("shared.back")}
      </button>
      <div className="flex w-full max-w-sm flex-col gap-6">
        <AppLink href="/" className="flex items-center gap-2 self-center font-black text-lg">
          <Logo size={40} />
          {t("shared.brand")}
        </AppLink>
        {children}
      </div>
    </div>
  )
}
