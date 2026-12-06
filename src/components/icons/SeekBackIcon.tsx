import type { ComponentPropsWithRef } from 'react'

export function SeekBackIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M8 3 4 6l4 3M4 6h7a6 6 0 0 1 2.5 11.46" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="m3.5 13 1.5-1v5m3-3.5a1.5 1.5 0 0 1 3 0v2a1.5 1.5 0 0 1-3 0z" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
