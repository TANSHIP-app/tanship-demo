import { defineConfig } from 'vite'

import { tanstackStart } from '@tanstack/react-start/plugin/vite'

import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { cloudflare } from '@cloudflare/vite-plugin'

const config = defineConfig({
  envDir: process.env.TANSHIP_TRACKED_CLOUDFLARE_BUILD === '1' ? false : undefined,
  build: {
    chunkSizeWarningLimit: 900,
  },
  server: {
    allowedHosts: true,
    strictPort: true,
    watch: {
      // External-volume saves can emit duplicate dotenv events and overlap Cloudflare restarts.
      // Dotenv files are still loaded at startup; restart the dev server after changing them.
      ignored: ['**/.env', '**/.env.*'],
    },
  },
  resolve: {
    tsconfigPaths: true,
  },
  ssr: {
    noExternal: ['react-tweet', 'motion'],
  },
  plugins: [
    tailwindcss(),
    tanstackStart({
      server: { entry: './server.ts' },
    }),
    viteReact(),
    cloudflare({
      remoteBindings: false,
      viteEnvironment: {
        name: 'ssr',
      },
    }),
  ],
})

export default config
