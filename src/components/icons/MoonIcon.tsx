import type { ComponentPropsWithRef } from 'react'

export function MoonIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M13.75 9.18a5.78 5.78 0 0 1-6.93-6.93 5.8 5.8 0 1 0 6.93 6.93Z" />
    </svg>
  )
}
