import * as React from "react"
import { setPreferenceCookie } from "@/lib/cookie-preference"

export function usePersistedPreference<T>(options: {
  key: string
  defaultValue: T
  serverValue?: T | null
  serialize?: (val: T) => string
  /**
   * @deprecated Compatibility-only option. Cookie-backed preferences no longer
   * read localStorage after mount; deserialize persisted values during the
   * pre-paint migration or server preference parsing instead.
   */
  deserialize?: (raw: string) => T
}): [T, (val: T | ((prev: T) => T)) => void] {
  const {
    key,
    defaultValue,
    serverValue,
    serialize = JSON.stringify,
  } = options
  const [value, setValueInternal] = React.useState<T>(
    () => serverValue ?? defaultValue,
  )

  React.useLayoutEffect(() => {
    if (serverValue === null || serverValue === undefined) return
    try {
      localStorage.setItem(key, serialize(serverValue))
    } catch {
      // privacy mode
    }
  }, [key, serialize, serverValue])

  const setValue = React.useCallback(
    (next: T | ((prev: T) => T)) => {
      setValueInternal((prev) => {
        const resolved =
          typeof next === "function"
            ? (next as (prev: T) => T)(prev)
            : next

        try {
          localStorage.setItem(key, serialize(resolved))
        } catch {
          // privacy mode
        }
        setPreferenceCookie(key, serialize(resolved))

        return resolved
      })
    },
    [key, serialize],
  )

  return [value, setValue]
}
