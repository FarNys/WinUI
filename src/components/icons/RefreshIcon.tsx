import type { ComponentPropsWithRef } from 'react'

export function RefreshIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M16.5 8A7 7 0 1 0 17 11m-.5-7.5V8H12" />
    </svg>
  )
}
