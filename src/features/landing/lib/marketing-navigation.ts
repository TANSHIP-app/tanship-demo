export function resolveMarketingHref(pathname: string, href: string) {
  if (!href.startsWith('#')) {
    return href
  }

  if (pathname === '/') {
    return href
  }

  return `/${href}`
}

export function shouldSmoothScrollToSection(pathname: string, href: string) {
  return pathname === '/' && href.startsWith('#')
}
