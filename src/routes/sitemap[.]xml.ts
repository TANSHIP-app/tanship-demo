import { createFileRoute } from '@tanstack/react-router'
import { clientEnv } from '@/env/client'
import { localizePublicHref } from '@/i18n/public-url'

const BASE = clientEnv.VITE_BASE_URL

// Add new static routes here — sitemap does not auto-discover route files.
const STATIC_PAGES = [
  { path: '/', translated: true },
  { path: '/blog', translated: true },
  { path: '/about', translated: true },
  { path: '/privacy', translated: true },
] as const

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function hreflangLinks(enHref: string, zhHref: string, translated: boolean): string[] {
  const links = [`    <xhtml:link rel="alternate" hreflang="en" href="${esc(enHref)}" />`]
  if (translated) {
    links.push(`    <xhtml:link rel="alternate" hreflang="zh-CN" href="${esc(zhHref)}" />`)
  }
  links.push(`    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(enHref)}" />`)
  return links
}

function buildUrlBlocks(path: string, lastmod: string, translated: boolean): string[] {
  const enHref = new URL(path, BASE).toString()
  const links = hreflangLinks(enHref, new URL(localizePublicHref(path, 'zh'), BASE).toString(), translated)
  const blocks: string[] = []

  const enLines = [`  <url>`, `    <loc>${esc(enHref)}</loc>`]
  if (lastmod) enLines.push(`    <lastmod>${lastmod}</lastmod>`)
  enLines.push(...links, `  </url>`)
  blocks.push(enLines.join('\n'))

  if (translated) {
    const zhHref = new URL(localizePublicHref(path, 'zh'), BASE).toString()
    const zhLines = [`  <url>`, `    <loc>${esc(zhHref)}</loc>`]
    if (lastmod) zhLines.push(`    <lastmod>${lastmod}</lastmod>`)
    zhLines.push(...links, `  </url>`)
    blocks.push(zhLines.join('\n'))
  }

  return blocks
}

function buildSitemap(): string {
  const urls: string[] = []

  for (const { path, translated } of STATIC_PAGES) {
    urls.push(...buildUrlBlocks(path, '', translated))
  }

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`
}

export const Route = createFileRoute('/sitemap.xml')({
  server: {
    handlers: {
      GET: async () => {
        const xml = buildSitemap()
        return new Response(xml, {
          headers: {
            'Content-Type': 'application/xml; charset=utf-8',
            'Cache-Control': 'public, max-age=3600',
          },
        })
      },
    },
  },
})
