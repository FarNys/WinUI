import type { ComponentPropsWithRef } from 'react'

export function EyeIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M2.5 8.5c.6-1.9 2.3-4 5.5-4s4.9 2.1 5.5 4" stroke="currentColor" strokeLinecap="round" />
      <circle cx="8" cy="9.5" r="2" stroke="currentColor" />
    </svg>
  )
}
