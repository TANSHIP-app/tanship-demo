import {
  useNavigate,
  useRouter as useTanStackRouter,
} from '@tanstack/react-router'

export function useAppRouter() {
  const navigate = useNavigate()
  const router = useTanStackRouter()

  return {
    back: () => window.history.back(),
    forward: () => window.history.forward(),
    prefetch: (href: string) => router.preloadRoute({ to: href }),
    push: (href: string) => navigate({ to: href }),
    refresh: () => router.invalidate(),
    replace: (href: string) => navigate({ to: href, replace: true }),
  }
}
