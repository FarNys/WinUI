import type { ComponentPropsWithRef } from 'react'

export function BellIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M5.5 7a4.5 4.5 0 0 1 9 0v2.25c0 1.71.63 3.36 1.77 4.63a.75.75 0 0 1-.56 1.25H4.29a.75.75 0 0 1-.56-1.25A6.94 6.94 0 0 0 5.5 9.25V7Zm3 10a1.5 1.5 0 0 0 3 0" />
    </svg>
  )
}
