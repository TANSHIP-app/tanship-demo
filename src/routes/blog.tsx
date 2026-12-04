import { createFileRoute } from '@tanstack/react-router'

import { BlogListPage } from '@/features/blog/blog-list-page'
import { getRouteSeo, getRouteTranslator } from '@/i18n/seo'

export const Route = createFileRoute('/blog')({
  head: ({ match }) => {
    const locale = match.context.locale
    const t = getRouteTranslator(locale, 'landing')
    return getRouteSeo({
      title: t('seo.blog.title'),
      description: t('seo.blog.description'),
      publicHref: '/blog',
      locale,
    })
  },
  component: BlogRoute,
})

function BlogRoute() {
  return <BlogListPage />
}
