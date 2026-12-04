import * as React from 'react'
import { cva } from 'class-variance-authority'

import { cn } from '@/lib/utils'

export type ArticleContentVariant = 'article' | 'docs' | 'release'

export interface ArticleContentProps extends React.ComponentProps<'div'> {
  variant?: ArticleContentVariant
}

export const ARTICLE_CONTENT_BODY_CLASSES =
  'text-base leading-7 sm:text-[1.0625rem] sm:leading-[1.875rem]'

const articleContentVariants = cva(
  [
    'prose dark:prose-invert',
    ARTICLE_CONTENT_BODY_CLASSES,
    'prose-h1:text-4xl prose-h1:leading-11 sm:prose-h1:text-5xl sm:prose-h1:leading-14',
    'prose-h2:text-2xl prose-h2:leading-8 sm:prose-h2:mt-12 sm:prose-h2:mb-6 sm:prose-h2:text-[1.75rem] sm:prose-h2:leading-9',
    'prose-h3:text-xl prose-h3:leading-8 sm:prose-h3:mt-9 sm:prose-h3:mb-4 sm:prose-h3:text-[1.375rem] sm:prose-h3:leading-8',
    'sm:prose-h4:text-lg sm:prose-h4:leading-7',
    'prose-p:my-5 prose-p:tracking-tight prose-ol:my-5 prose-ol:pl-4 prose-ul:my-5 prose-ul:pl-4 prose-li:my-2 prose-li:pl-0 prose-li:marker:text-foreground',
    'prose-headings:scroll-mt-8 prose-headings:font-semibold prose-headings:tracking-tight',
    'prose-a:no-underline prose-a:text-primary',
    'prose-code:before:content-none prose-code:after:content-none',
  ],
  {
    variants: {
      variant: {
        article: 'mx-auto max-w-[53.125rem]',
        docs: 'max-w-none',
        release: 'max-w-none prose-img:rounded-lg',
      },
    },
    defaultVariants: {
      variant: 'article',
    },
  },
)

export function ArticleContent({
  className,
  variant,
  ...props
}: ArticleContentProps) {
  return (
    <div
      data-slot="article-content"
      className={cn(articleContentVariants({ variant }), className)}
      {...props}
    />
  )
}
