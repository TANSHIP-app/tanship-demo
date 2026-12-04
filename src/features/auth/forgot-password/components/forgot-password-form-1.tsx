"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { TFunction } from "i18next"
import { useMemo } from "react"
import { useForm } from "react-hook-form"
import { useTranslation } from "react-i18next"
import { z } from "zod"
import {
  buildAuthPageHref,
  getLocaleFromLanguage,
} from "@/lib/auth-redirect"
import { cn } from "@/lib/utils"
import { AppLink } from "@/components/app-link"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import { showDemoAction } from "@/lib/demo-action"
import { typographyVariants } from "@/lib/typography"

const createForgotPasswordFormSchema = (t: TFunction<"auth">) => z.object({
  email: z
    .string()
    .min(1, t("forgotPassword.validation.emailRequired"))
    .email(t("shared.validation.invalidEmail")),
})

type ForgotPasswordFormValues = z.infer<ReturnType<typeof createForgotPasswordFormSchema>>

export function ForgotPasswordForm1({
  redirect = null,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  redirect?: string | null
}) {
  const { t, i18n } = useTranslation("auth")
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const signInHref = buildAuthPageHref("/sign-in", locale, redirect)
  const forgotPasswordFormSchema = useMemo(
    () => createForgotPasswordFormSchema(t),
    [t],
  )
  const forgotPasswordFormResolver = useMemo(
    () => zodResolver(forgotPasswordFormSchema),
    [forgotPasswordFormSchema],
  )
  const form = useForm<ForgotPasswordFormValues>({
    resolver: forgotPasswordFormResolver,
    defaultValues: {
      email: "",
    },
  })

  function onSubmit(_values: ForgotPasswordFormValues) {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
            {t("forgotPassword.title")}
          </CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>
            {t("forgotPassword.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-6">
                <div className="grid gap-6">
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className={typographyVariants({ role: 'label' })}>
                          {t("shared.email")}
                        </FormLabel>
                        <FormControl>
                          <Input
                            type="email"
                            autoComplete="email"
                            placeholder={t("shared.emailPlaceholder")}
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full cursor-pointer">
                    {t("forgotPassword.submit")}
                  </Button>
                </div>
                <div className={typographyVariants({ role: 'supporting', className: 'text-center text-foreground' })}>
                  {t("forgotPassword.rememberPassword")} {" "}
                  <AppLink href={signInHref} className="underline underline-offset-4">
                    {t("forgotPassword.backToSignIn")}
                  </AppLink>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  )
}
