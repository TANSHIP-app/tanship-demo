import { cva, type VariantProps } from 'class-variance-authority'

export const landingPageTextVariants = cva('font-sans', {
  variants: {
    role: {
      heroTitle:
        'text-4xl font-bold leading-10 tracking-tight text-foreground sm:text-5xl sm:leading-[3.25rem] lg:text-6xl lg:leading-16',
      heroLead:
        'text-lg font-normal leading-7 text-muted-foreground sm:text-xl sm:leading-7',
      heroAction: 'text-base font-medium leading-6',
      sectionTitle:
        'text-3xl font-semibold leading-9 tracking-tight text-foreground sm:text-4xl sm:leading-11 lg:text-[2.5rem] lg:leading-12',
      sectionLead: 'text-lg font-normal leading-7 text-muted-foreground',
      featureTitle:
        'text-2xl font-semibold leading-8 tracking-tight text-foreground sm:text-3xl sm:leading-9',
    },
  },
})

export type LandingPageTextRole = NonNullable<
  VariantProps<typeof landingPageTextVariants>['role']
>
