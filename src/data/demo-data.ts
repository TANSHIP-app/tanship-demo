export type PaymentProvider = 'creem' | 'stripe' | 'paypal'
export type MembershipTier = 'free' | 'pro' | 'lifetime'
export type ProductId = 'free' | 'pro' | 'lifetime'
export type PriceId = 'pro_monthly' | 'pro_yearly' | 'lifetime'
export type BillingInterval = 'month' | 'year'
export type PaymentCheckoutConflictCode =
  | 'already_subscribed'
  | 'already_owned_lifetime'
  | 'subscription_payment_required'
  | 'subscription_paused'
  | 'subscription_cancellation_required'
  | 'checkout_in_progress'
  | 'payment_confirmation_pending'
  | 'checkout_status_unavailable'
export type PaymentOrderStatus =
  | 'checkout_created'
  | 'paid'
  | 'canceled'
  | 'refunded'
  | 'failed'

export type PaymentMembershipSummary = {
  tier: MembershipTier
  hasPaidAccess: boolean
  showRing: boolean
  showCrown: boolean
}

export type DemoSession = {
  user: {
    id: string
    name: string
    firstName: string | null
    lastName: string | null
    email: string
    image?: string
    profileAvatarUrl: string | null
    emailVerified: boolean
  }
  session: { id: string; expiresAt: string }
  membership: PaymentMembershipSummary
}

export const DEMO_SESSION: DemoSession = {
  user: {
    id: 'demo-user',
    name: 'Alex Morgan',
    firstName: 'Alex',
    lastName: 'Morgan',
    email: 'alex@example.com',
    image: '/avatar/ship-tanship.webp',
    profileAvatarUrl: null,
    emailVerified: true,
  },
  session: {
    id: 'demo-session',
    expiresAt: '2099-12-31T23:59:59.000Z',
  },
  membership: {
    tier: 'pro',
    hasPaidAccess: true,
    showRing: true,
    showCrown: true,
  },
}
