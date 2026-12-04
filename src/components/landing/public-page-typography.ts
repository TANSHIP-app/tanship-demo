import { cva, type VariantProps } from 'class-variance-authority'

import { TYPOGRAPHY_ROLE_CLASSES } from '@/lib/typography'

export const publicPageTextVariants = cva('', {
  variants: {
    role: {
      title: TYPOGRAPHY_ROLE_CLASSES.pageTitle,
      sectionTitle: TYPOGRAPHY_ROLE_CLASSES.sectionTitle,
      lead: TYPOGRAPHY_ROLE_CLASSES.lead,
    },
  },
})

export type PublicPageTextRole = NonNullable<
  VariantProps<typeof publicPageTextVariants>['role']
>

export type PublicPageSurface = 'embedded' | 'public'

export const PUBLIC_PAGE_HEADER_WIDTH_CLASS = 'mx-auto max-w-[75ch]'
export const PUBLIC_PAGE_HEADER_TOP_SPACING_CLASS = 'pt-10 sm:pt-13 lg:pt-16'
