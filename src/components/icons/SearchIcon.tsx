import type { ComponentProps } from 'react'

export function SearchIcon(props: ComponentProps<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" focusable="false" {...props}>
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.25 10.25 3.25 3.25" />
    </svg>
  )
}
