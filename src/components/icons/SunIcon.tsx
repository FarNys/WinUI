import type { ComponentPropsWithRef } from 'react'

export function SunIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true" focusable="false" {...props}>
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1.5V3m0 10v1.5M1.5 8H3m10 0h1.5M3.4 3.4l1.06 1.06m7.08 7.08 1.06 1.06m0-9.2-1.06 1.06m-7.08 7.08L3.4 12.6" />
    </svg>
  )
}
