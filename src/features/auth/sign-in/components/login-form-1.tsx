"use client"

import { zodResolver } from "@hookform/resolvers/zod"
import type { TFunction } from "i18next"
import { useMemo } from "react"
import { useForm } from "react-hook-form"
import { Trans, useTranslation } from "react-i18next"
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
import { GoogleAuthIcon } from "@/features/auth/components/google-auth-icon"
import { showDemoAction } from "@/lib/demo-action"
import { typographyVariants } from "@/lib/typography"

const createLoginFormSchema = (t: TFunction<"auth">) => z.object({
  email: z.string().email(t("shared.validation.invalidEmail")),
  password: z.string().min(1, t("shared.validation.passwordRequired")),
})

type LoginFormValues = z.infer<ReturnType<typeof createLoginFormSchema>>

export function LoginForm1({
  showGoogleAuth = false,
  redirect = null,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  showGoogleAuth?: boolean
  redirect?: string | null
}) {
  const { t, i18n } = useTranslation("auth")
  const locale = getLocaleFromLanguage(i18n.resolvedLanguage)
  const signUpHref = buildAuthPageHref("/sign-up", locale, redirect)
  const forgotPasswordHref = buildAuthPageHref("/forgot-password", locale, redirect)
  const loginFormSchema = useMemo(() => createLoginFormSchema(t), [t])
  const loginFormResolver = useMemo(
    () => zodResolver(loginFormSchema),
    [loginFormSchema],
  )
  const form = useForm<LoginFormValues>({
    resolver: loginFormResolver,
    defaultValues: {
      email: "",
      password: "",
    },
  })

  function onSubmit(_values: LoginFormValues) {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  function onGoogleSignIn() {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
            {t("signIn.title")}
          </CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>
            {t("signIn.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-6">
                <div className="grid gap-4">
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
                  <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <div className="flex items-center">
                          <FormLabel className={typographyVariants({ role: 'label' })}>
                            {t("shared.password")}
                          </FormLabel>
                          <AppLink
                            href={forgotPasswordHref}
                            className={typographyVariants({
                              role: 'supporting',
                              className: 'ml-auto text-foreground underline-offset-4 hover:underline',
                            })}
                          >
                            {t("signIn.forgotPassword")}
                          </AppLink>
                        </div>
                        <FormControl>
                          <Input type="password" autoComplete="current-password" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full cursor-pointer">
                    {t("signIn.submit")}
                  </Button>

                  {showGoogleAuth ? (
                    <Button
                      variant="outline"
                      className="w-full cursor-pointer"
                      type="button"
                      onClick={onGoogleSignIn}
                    >
                      <GoogleAuthIcon />
                      {t("signIn.google")}
                    </Button>
                  ) : null}
                </div>
                <div className={typographyVariants({ role: 'supporting', className: 'text-center text-foreground' })}>
                  {t("signIn.noAccount")} {" "}
                  <AppLink href={signUpHref} className="underline underline-offset-4">
                    {t("signIn.signUp")}
                  </AppLink>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
      <div className={typographyVariants({
        role: 'caption',
        className: '*:[a]:hover:text-primary text-center *:[a]:underline *:[a]:underline-offset-4',
      })}>
        <Trans
          i18nKey="shared.legal.disclaimer"
          ns="auth"
          components={{
            privacy: <AppLink href="/privacy" />,
          }}
        />
      </div>
    </div>
  )
}
