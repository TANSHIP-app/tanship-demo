import { cn } from '@/lib/utils'

export const TYPOGRAPHY_ROLE_CLASSES = {
  pageTitle:
    'text-4xl font-semibold leading-11 tracking-tight text-foreground sm:text-5xl sm:leading-14',
  sectionTitle:
    'text-2xl font-semibold leading-8 tracking-tight text-foreground sm:text-3xl sm:leading-10',
  surfaceTitle:
    'text-xl font-semibold leading-7 tracking-tight text-foreground',
  subsectionTitle:
    'text-lg font-semibold leading-7 tracking-tight text-foreground',
  lead:
    'text-base font-normal leading-7 text-muted-foreground sm:text-lg sm:leading-8',
  body: 'text-base font-normal leading-7 text-foreground',
  supporting: 'text-sm font-normal leading-6 text-muted-foreground',
  label: 'text-sm font-medium leading-5 text-foreground',
  control:
    'text-base font-normal leading-6 text-foreground md:text-sm md:leading-5',
  caption: 'text-xs font-normal leading-5 text-muted-foreground',
  eyebrow:
    'text-xs font-semibold leading-5 uppercase tracking-wider text-muted-foreground',
} as const

export type TypographyRole = keyof typeof TYPOGRAPHY_ROLE_CLASSES

interface TypographyVariantsOptions {
  role: TypographyRole
  className?: string
}

export function typographyVariants({
  role,
  className,
}: TypographyVariantsOptions): string {
  return cn(TYPOGRAPHY_ROLE_CLASSES[role], className)
}
