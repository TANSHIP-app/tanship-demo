# TanShip Demo

TanShip Demo is the free, open-source frontend showcase for TanShip. It demonstrates the public website, localized application flows, and business dashboard UI on a modern TanStack Start and Cloudflare Workers stack.

**Looking for the complete TanShip product with production-ready backend capabilities? Visit the [official TanShip website](https://tanship.app).**

[Official Website](https://tanship.app) 

## Overview

This repository is intentionally focused on presentation and frontend experience. It is useful for exploring the design system, responsive layouts, route-based localization, dashboard interface, and Cloudflare SSR setup without configuring a database or third-party services.

Business actions are safe previews. Authentication, payments, database persistence, email delivery, AI generation, file uploads, and newsletter delivery do not call production services or persist user data in this demo.

## Demo vs. Full TanShip

| Capability | TanShip Demo | Full TanShip |
| --- | --- | --- |
| Marketing website and responsive UI | Included | Included |
| English and Simplified Chinese routes | Included | Included |
| Business dashboard interface | Included | Included |
| Auth and checkout screens | UI preview | Production workflows |
| Database, payments, and email | Not connected | Production integrations |
| AI, uploads, and business automation | Not connected | Complete capabilities |

Explore the complete product, integrations, and latest TanShip offering at **[tanship.app](https://tanship.app)**.

## Included Features

- Responsive Home, About, Privacy, and Blog pages
- A public Business Dashboard with realistic demonstration data
- Authentication, account recovery, and checkout preview flows
- English routes without a prefix and Simplified Chinese routes under `/zh`
- Light, dark, and system color modes
- TanStack Start server-side rendering on Cloudflare Workers
- SEO metadata, `robots.txt`, and `sitemap.xml`
- Google Analytics and Microsoft Clarity integration points
- Localized demo notices for actions that require the full product

## Tech Stack

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Tailwind CSS v4 and shadcn/ui
- Motion for interface animation
- i18next for EN/ZH localization
- Cloudflare Workers for SSR and static assets

## Quick Start

Requirements: Node.js and pnpm.

```bash
pnpm install
pnpm dev
```

Open the URL printed by Vite, normally `http://localhost:3000`.

Local development does not require a database, application secrets, payment credentials, or email configuration.

## Commands

```bash
pnpm dev               # Start the local development server
pnpm build             # Create the production client and Worker SSR build
pnpm preview           # Preview the production build locally
pnpm generate-routes   # Regenerate the TanStack Router route tree
pnpm deploy:dry-run    # Build and validate a Cloudflare deployment
pnpm deploy            # Build and deploy with Wrangler
```

## Deployment

The production build targets Cloudflare Workers. Static assets use the Worker asset binding, while application requests are rendered through the TanStack Start server entry point.

Before deploying your own copy, authenticate Wrangler and update `wrangler.jsonc` with your Worker name, domain, base URL, and optional analytics identifiers.

```bash
pnpm deploy:dry-run
pnpm deploy
```

## Full TanShip

This open-source repository is the streamlined demonstration edition. For the complete TanShip product, production backend integrations, and the latest official information, visit:

### [tanship.app — Official TanShip Website](https://tanship.app)

## License

TanShip Demo is free and open source under the [MIT License](LICENSE).
