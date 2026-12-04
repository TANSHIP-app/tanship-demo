export const newsletter = {
  email: {
    confirmation: {
      subject: 'Confirm your TanShip newsletter subscription',
      intro: 'Confirm your email address to subscribe to the TanShip newsletter.',
      action: 'Confirm subscription',
      expiry: 'This confirmation link expires in 24 hours.',
      ignore: 'If you did not request this subscription, you can ignore this email.',
    },
    welcome: {
      subject: 'You are subscribed to the TanShip newsletter',
      intro: 'Your TanShip newsletter subscription is now active.',
      unsubscribeIntro: 'You can unsubscribe at any time using this link:',
      action: 'Unsubscribe from newsletter',
    },
  },
  pages: {
    confirm: {
      seo: {
        title: 'Confirm Your Newsletter Subscription',
        description: 'Confirm your TanShip newsletter subscription.',
      },
      confirming: {
        title: 'Confirming your subscription',
        description: 'Please wait while we confirm your email address.',
      },
      confirmed: {
        title: 'Subscription confirmed',
        description: 'Your subscription is confirmed.',
      },
      alreadyConfirmed: {
        title: 'Already confirmed',
        description: 'This subscription was already confirmed.',
      },
      invalid: {
        title: 'Invalid confirmation link',
        description: 'This confirmation link is invalid or has expired.',
      },
      unavailable: {
        title: 'Confirmation unavailable',
        description: 'Newsletter confirmation is temporarily unavailable. Please try again later.',
      },
    },
    unsubscribe: {
      seo: {
        title: 'Unsubscribe from Newsletter Updates',
        description: 'Manage your TanShip newsletter subscription.',
      },
      checking: {
        title: 'Checking your subscription',
        description: 'Please wait while we verify your unsubscribe link.',
      },
      active: {
        title: 'Unsubscribe from newsletter',
        description: 'Confirm that you want to stop receiving newsletter emails at this address.',
        action: 'Confirm unsubscribe',
      },
      unsubscribing: 'Unsubscribing…',
      unsubscribed: {
        title: 'Unsubscribed',
        description: 'You have been unsubscribed.',
      },
      alreadyUnsubscribed: {
        title: 'Already unsubscribed',
        description: 'You are already unsubscribed from this newsletter.',
      },
      invalid: {
        title: 'Invalid unsubscribe link',
        description: 'This unsubscribe link is invalid.',
      },
      unavailable: {
        title: 'Unsubscribe unavailable',
        description: 'Unsubscribe is temporarily unavailable. Please try again later.',
      },
      actionError: {
        title: 'Unsubscribe failed',
        description: 'Unsubscribe could not be completed. Please try again.',
        action: 'Try again',
      },
    },
    backHome: 'Back to home',
  },
  footer: {
    submitting: 'Subscribing…',
    accepted: 'Check your email to confirm your subscription.',
    rateLimited: 'Too many attempts. Please try again later.',
    unavailable: 'Newsletter signup is temporarily unavailable. Please try again.',
  },
} as const
