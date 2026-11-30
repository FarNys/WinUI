import type { ComponentPropsWithRef } from 'react'

export function CalendarIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="currentColor" />
      <path d="M1.5 5h13" stroke="currentColor" />
      <path d="M5 8h.01M8 8h.01M11 8h.01M5 11h.01M8 11h.01M11 11h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}
