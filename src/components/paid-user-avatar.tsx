import { Crown } from 'lucide-react'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { cn } from '@/lib/utils'
import type { PaymentMembershipSummary } from '@/data/demo-data'
import { getInitials } from '@/utils/get-initials'

const SIZE_CLASSES = {
  sm: 'h-8 w-8',
  md: 'h-9 w-9',
} as const

export function PaidUserAvatar({
  user,
  membership,
  size = 'sm',
  className,
}: {
  user: {
    name: string
    image?: string | null
  }
  membership: PaymentMembershipSummary
  size?: keyof typeof SIZE_CLASSES
  className?: string
}) {
  const avatarSize = SIZE_CLASSES[size]

  return (
    <div
      data-testid="paid-user-avatar-root"
      data-membership-tier={membership.tier}
      className={cn(
        'relative inline-flex shrink-0 rounded-full',
        membership.showRing &&
          'bg-gradient-to-br from-amber-400 via-yellow-300 to-orange-400 p-[2px]',
        className,
      )}
    >
      {user.image ? (
        <img
          src={user.image}
          alt={user.name}
          fetchPriority="high"
          className={cn(
            membership.showRing && 'bg-background',
            avatarSize,
            'rounded-full object-cover',
          )}
        />
      ) : (
        <Avatar className={cn(membership.showRing && 'bg-background', avatarSize, 'rounded-full')}>
          <AvatarFallback className="rounded-full">{getInitials(user.name)}</AvatarFallback>
        </Avatar>
      )}
      {membership.showCrown ? (
        <span
          data-testid="paid-user-avatar-crown"
          aria-hidden="true"
          className="absolute -right-1 -top-1 inline-flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-amber-950 ring-2 ring-background"
        >
          <Crown className="size-2.5 fill-current" />
        </span>
      ) : null}
    </div>
  )
}
