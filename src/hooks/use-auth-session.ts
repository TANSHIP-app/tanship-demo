import { DEMO_SESSION } from '@/data/demo-data'

export function useAuthSession() {
  return {
    data: DEMO_SESSION,
    isPending: false,
    error: null,
  }
}
