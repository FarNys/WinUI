import type { ComponentPropsWithRef } from 'react'

export function PersonIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg viewBox="0 0 20 20" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false" {...props}>
      <circle cx="10" cy="6" r="3" />
      <path d="M4 16.5v-.75A3.75 3.75 0 0 1 7.75 12h4.5A3.75 3.75 0 0 1 16 15.75v.75" strokeLinecap="round" />
    </svg>
  )
}
