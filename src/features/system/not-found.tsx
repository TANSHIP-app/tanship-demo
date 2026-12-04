"use client"

import { AppImage as Image } from "@/components/app-image"
import { Button } from "@/components/ui/button"
import { useAppRouter } from "@/hooks/use-app-router"
import { useTranslation } from "react-i18next"
import { typographyVariants } from "@/lib/typography"

export default function NotFound() {
  const router = useAppRouter()
  const { t } = useTranslation("common")

  return (
    <div className='mx-auto flex min-h-dvh flex-col items-center justify-center gap-8 p-8 md:gap-12 md:p-16'>
      <Image
        src='https://ui.shadcn.com/placeholder.svg'
        alt={t('system.notFound.imageAlt')}
        width={960}
        height={540}
        className='aspect-video w-240 rounded-xl object-cover dark:brightness-[0.95] dark:invert'
      />
      <div className='text-center'>
        <h1 className='mb-4 text-3xl font-bold'>404</h1>
        <h2 className={typographyVariants({ role: 'sectionTitle', className: 'mb-3' })}>
          {t('system.notFound.title')}
        </h2>
        <p className={typographyVariants({ role: 'body' })}>
          {t('system.notFound.description')}
        </p>
        <div className='mt-6 flex items-center justify-center gap-4 md:mt-8'>
          <Button className='cursor-pointer' onClick={() => router.push('/')}>{t('system.notFound.home')}</Button>
        </div>
      </div>
    </div>
  )
}
