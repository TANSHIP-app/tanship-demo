import * as React from 'react'
import { Link as RouterLink } from '@tanstack/react-router'

type AppLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href: string
}

const NATIVE_HREF_RE = /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i

export function AppLink({ href, children, ...props }: AppLinkProps) {
  if (NATIVE_HREF_RE.test(href) || props.target === '_blank') {
    return (
      <a href={href} {...props}>
        {children}
      </a>
    )
  }

  return (
    <RouterLink to={href} {...props}>
      {children}
    </RouterLink>
  )
}
