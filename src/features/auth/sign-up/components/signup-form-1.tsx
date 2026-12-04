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
import { Checkbox } from "@/components/ui/checkbox"
import { GoogleAuthIcon } from "@/features/auth/components/google-auth-icon"
import {
  AUTH_PASSWORD_MIN_LENGTH,
  hasPasswordLetterAndNumber,
  getPasswordStrength,
  type PasswordStrength,
} from "@/features/auth/lib/password-policy"
import { showDemoAction } from "@/lib/demo-action"
import { typographyVariants } from "@/lib/typography"

const createSignupFormSchema = (t: TFunction<"auth">) => z.object({
  firstName: z.string().min(1, t("signUp.validation.firstNameRequired")),
  lastName: z.string().min(1, t("signUp.validation.lastNameRequired")),
  email: z.string().email(t("shared.validation.invalidEmail")),
  password: z
    .string()
    .min(AUTH_PASSWORD_MIN_LENGTH, t("shared.validation.passwordMinimum"))
    .refine(hasPasswordLetterAndNumber, t("shared.validation.passwordLetterNumber")),
  confirmPassword: z.string().min(AUTH_PASSWORD_MIN_LENGTH, t("signUp.validation.confirmPasswordRequired")),
  terms: z.boolean().refine(val => val === true, t("signUp.validation.termsRequired")),
}).refine((data) => data.password === data.confirmPassword, {
  message: t("signUp.validation.passwordMismatch"),
  path: ["confirmPassword"],
})

type SignupFormValues = z.infer<ReturnType<typeof createSignupFormSchema>>

export function SignupForm1({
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
  const signInHref = buildAuthPageHref("/sign-in", locale, redirect)
  const signupFormSchema = useMemo(() => createSignupFormSchema(t), [t])
  const signupFormResolver = useMemo(
    () => zodResolver(signupFormSchema),
    [signupFormSchema],
  )
  const form = useForm<SignupFormValues>({
    resolver: signupFormResolver,
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  })

  const watchedPassword = form.watch("password")
  const watchedConfirm = form.watch("confirmPassword")
  const passwordStrength = getPasswordStrength(watchedPassword)
  const confirmMatchState: 'empty' | 'match' | 'mismatch' =
    !watchedConfirm ? 'empty'
    : watchedPassword === watchedConfirm ? 'match'
    : 'mismatch'

  function onSubmit(_values: SignupFormValues) {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  function onGoogleSignUp() {
    showDemoAction(t("demo.actionUnavailable", { ns: "common" }))
  }

  return (
    <div className={cn("flex flex-col gap-6", className)} {...props}>
      <Card>
        <CardHeader className="text-center">
          <CardTitle className={typographyVariants({ role: 'surfaceTitle' })}>
            {t("signUp.title")}
          </CardTitle>
          <CardDescription className={typographyVariants({ role: 'supporting' })}>
            {t("signUp.description")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} noValidate>
              <div className="grid gap-6">
                <div className="grid gap-4">
                  <div className="grid grid-cols-2 gap-3">
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={typographyVariants({ role: 'label' })}>
                            {t("signUp.firstName")}
                          </FormLabel>
                          <FormControl>
                            <Input
                              autoComplete="given-name"
                              placeholder={t("signUp.firstNamePlaceholder")}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className={typographyVariants({ role: 'label' })}>
                            {t("signUp.lastName")}
                          </FormLabel>
                          <FormControl>
                            <Input
                              autoComplete="family-name"
                              placeholder={t("signUp.lastNamePlaceholder")}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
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
                          <FormLabel className={typographyVariants({ role: 'label' })}>
                            {t("shared.password")}
                          </FormLabel>
                          <FormControl>
                            <Input type="password" autoComplete="new-password" {...field} />
                          </FormControl>
                          {watchedPassword ? (
                            <PasswordStrengthBar
                              strength={passwordStrength}
                              label={t(`shared.validation.passwordStrength.${passwordStrength}`)}
                            />
                          ) : null}
                          <p className={typographyVariants({ role: 'caption' })}>
                            {t("shared.validation.passwordHint")}
                          </p>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  <FormField
                    control={form.control}
                    name="confirmPassword"
                    render={({ field }) => (
                        <FormItem>
                          <FormLabel className={typographyVariants({ role: 'label' })}>
                            {t("signUp.confirmPassword")}
                          </FormLabel>
                          <FormControl>
                            <Input type="password" autoComplete="new-password" {...field} />
                          </FormControl>
                          {confirmMatchState !== 'empty' ? (
                            <p
                              className={typographyVariants({
                                role: 'caption',
                                className:
                                  confirmMatchState === 'match'
                                    ? 'text-green-600'
                                    : 'text-destructive',
                              })}
                            >
                              {confirmMatchState === 'match'
                                ? t('shared.validation.passwordsMatch')
                                : t('shared.validation.passwordsMismatch')}
                            </p>
                          ) : null}
                          <FormMessage />
                        </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="terms"
                    render={({ field }) => (
                      <FormItem className="flex items-start space-x-2">
                        <FormControl>
                          <Checkbox
                            checked={field.value === true}
                            onCheckedChange={(checked) => field.onChange(checked === true)}
                            className="mt-0.5"
                          />
                        </FormControl>
                        <FormLabel className={typographyVariants({ role: 'label' })}>
                          {t("signUp.termsLabel")}
                        </FormLabel>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <Button type="submit" className="w-full cursor-pointer">
                    {t("signUp.submit")}
                  </Button>

                  {showGoogleAuth ? (
                    <Button
                      variant="outline"
                      className="w-full cursor-pointer"
                      type="button"
                      onClick={onGoogleSignUp}
                    >
                      <GoogleAuthIcon />
                      {t("signUp.google")}
                    </Button>
                  ) : null}
                </div>
                <div className={typographyVariants({ role: 'supporting', className: 'text-center text-foreground' })}>
                  {t("signUp.hasAccount")} {" "}
                  <AppLink href={signInHref} className="underline underline-offset-4">
                    {t("signUp.signIn")}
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

function PasswordStrengthBar({
  strength,
  label,
}: {
  strength: PasswordStrength
  label: string
}) {
  const barColor =
    strength === 'weak'
      ? 'bg-destructive'
      : strength === 'medium'
        ? 'bg-amber-400'
        : 'bg-green-500'

  const filled =
    strength === 'weak' ? 1 : strength === 'medium' ? 2 : 3

  return (
    <div className="space-y-1">
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={cn(
              'h-1 flex-1 rounded-full',
              i < filled ? barColor : 'bg-muted',
            )}
          />
        ))}
      </div>
      <p className={typographyVariants({ role: 'caption' })}>{label}</p>
    </div>
  )
}
