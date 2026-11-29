'use client'
import { useSyncExternalStore, type ReactNode } from 'react'

const subscribe = () => () => {}

/** Renders its children only in the browser: they read localStorage while they render, which the static build cannot do. */
export function ClientOnly({ children }: { children: ReactNode }) {
  const isBrowser = useSyncExternalStore(subscribe, () => true, () => false)
  return isBrowser ? children : null
}
