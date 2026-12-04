import { createEnv } from '@t3-oss/env-core'
import { z } from 'zod'

export const clientEnv = createEnv({
  clientPrefix: 'VITE_',
  client: {
    VITE_BASE_URL: z.url().default('http://localhost:3000'),
    VITE_CLARITY_PROJECT_ID: z.string().optional(),
    VITE_GA_MEASUREMENT_ID: z.string().optional(),
    VITE_ENABLE_TWITTER_TESTIMONIALS: z.string().optional(),
    VITE_TESTIMONIAL_TWEET_IDS: z.string().optional(),
  },
  runtimeEnv: import.meta.env,
})
