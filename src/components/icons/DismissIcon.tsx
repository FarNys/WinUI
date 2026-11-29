import type { ComponentPropsWithRef } from 'react'

// Fluent System Icons, Dismiss 16 Regular (MIT).
export function DismissIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeLinecap="round" />
    </svg>
  )
}
