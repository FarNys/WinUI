import type { ComponentPropsWithRef } from 'react'

export function NavigationMenuIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M2.5 4h11m-11 4h11m-11 4h11" stroke="currentColor" strokeLinecap="round" />
    </svg>
  )
}
