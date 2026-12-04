import { createFileRoute, redirect } from '@tanstack/react-router'

export const Route = createFileRoute('/register')({
  beforeLoad: ({ location }) => {
    const href = new URL(location.publicHref, 'http://auth.local')
    href.pathname = '/sign-up'

    throw redirect({
      href: `${href.pathname}${href.search}${href.hash}`,
      statusCode: 308,
      replace: true,
    })
  },
})
