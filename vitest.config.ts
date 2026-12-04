import { resolve } from 'node:path'

import { defineConfig } from 'vitest/config'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(process.cwd(), 'src'),
    },
  },
  test: {
    maxWorkers: 3,
    passWithNoTests: true,
    exclude: ['**/node_modules/**'],
  },
})
