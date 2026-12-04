"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { TFunction } from "i18next"
import { useMemo } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"

import { getLocaleFromLanguage } from "@/lib/auth-redirect"
import {
  AUTH_PASSWORD_MIN_LENGTH,
  hasPasswordLetterAndNumber,
} from "@/features/auth/lib/password-policy"
import { localizePublicHref } from "@/i18n/public-url"
import { AppLink } from "@/components/app-link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { showDemoAction } from "@/lib/demo-action"
import { typographyVariants } from "@/lib/typography"

const createResetPasswordFormSchema = (t: TFunction<"auth">) => z.object({
  password: z
    .string()
    .min(AUTH_PASSWORD_MIN_LENGTH, t("shared.validation.passwordMinimum"))
    .refine(hasPasswordLetterAndNumber, t("shared.validation.passwordLetterNumber")),
})

type ResetPasswordFormValues = z.infer<ReturnType<typeof createResetPasswordFormSchema>>

export function ResetPasswordForm1() {
  const { t, i18n } = useTranslation("auth")
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const schema = useMemo(() => createResetPasswordFormSchema(t), [t])
  const form = useForm<ResetPasswordFormValues>({
    resolver: zodResolver(schema),
    defaultValues: { password: "" },
  })

  const token =
    typeof window === "undefined"
      ? ""
      : new URLSearchParams(window.location.search).get("token") || ""

  function onSubmit(_values: ResetPasswordFormValues) {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  return (
    <Card>
      <CardHeader className="text-center">
        <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
          {t("resetPassword.title")}
        </CardTitle>
        <CardDescription className={typographyVariants({ role: 'supporting' })}>
          {t("resetPassword.description")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!token ? (
          <div className={typographyVariants({ role: 'supporting', className: 'grid gap-4 text-center text-foreground' })}>
            <p className="text-destructive">{t("resetPassword.invalidToken")}</p>
            <AppLink
              href={localizePublicHref("/forgot-password", locale)}
              className="underline underline-offset-4"
            >
              {t("resetPassword.requestNew")}
            </AppLink>
          </div>
        ) : (
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-6">
                <FormField
                  control={form.control}
                  name="password"
                    render={({ field }) => (
                    <FormItem>
                      <FormLabel className={typographyVariants({ role: 'label' })}>
                        {t("resetPassword.newPassword")}
                      </FormLabel>
                      <FormControl>
                        <Input type="password" autoComplete="new-password" {...field} />
                      </FormControl>
                      <p className={typographyVariants({ role: 'caption' })}>
                        {t("shared.validation.passwordHint")}
                      </p>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" className="w-full cursor-pointer">
                  {t("resetPassword.submit")}
                </Button>
              </div>
            </form>
          </Form>
        )}
      </CardContent>
    </Card>
  )
}
