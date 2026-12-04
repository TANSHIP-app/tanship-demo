import { cva, type VariantProps } from 'class-variance-authority'

export const siteChromeTextVariants = cva('', {
  variants: {
    role: {
      brand: 'text-lg font-black leading-none text-foreground',
      primary: 'text-sm font-medium leading-5 text-foreground',
      mobilePrimary: 'text-base font-medium leading-6 text-foreground',
      section: 'text-sm font-semibold leading-5 text-foreground',
      link: 'text-sm font-normal leading-5 text-muted-foreground',
      body: 'text-sm font-normal leading-6 text-muted-foreground',
      supporting: 'text-xs font-normal leading-5 text-muted-foreground',
      accent: 'text-sm font-medium leading-5 text-primary',
    },
  },
})

export type SiteChromeTextRole = NonNullable<
  VariantProps<typeof siteChromeTextVariants>['role']
>
