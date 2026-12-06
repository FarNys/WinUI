import type { ComponentPropsWithRef } from 'react'

export function RepeatIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M3 9V7a2 2 0 0 1 2-2h10m-3-3 3 3-3 3m5 3v2a2 2 0 0 1-2 2H5m3-3-3 3 3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
