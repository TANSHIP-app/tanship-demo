import { Outlet, createFileRoute } from '@tanstack/react-router'

import AuthLayout from '@/features/auth/layout'

export const Route = createFileRoute('/_auth')({
  component: AuthShell,
})

function AuthShell() {
  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  )
}
