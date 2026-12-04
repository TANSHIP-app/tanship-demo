import { createFileRoute } from '@tanstack/react-router'
import { clientEnv } from '@/env/client'

export const Route = createFileRoute('/robots.txt')({
  server: {
    handlers: {
      GET: async () => {
        const base = clientEnv.VITE_BASE_URL
        const content = `# https://www.robotstxt.org/robotstxt.html
#
# Add AI crawler blocks here if desired, e.g.:
#   User-agent: GPTBot
#   Disallow: /
#   User-agent: CCBot
#   Disallow: /

User-agent: *
Allow: /

# 308 redirects — no content
Disallow: /login
Disallow: /zh/login
Disallow: /register
Disallow: /zh/register

# English canonical alias (all 308 redirects)
Disallow: /en/

Sitemap: ${base}/sitemap.xml
`

        return new Response(content, {
          headers: {
            'Content-Type': 'text/plain; charset=utf-8',
          },
        })
      },
    },
  },
})
