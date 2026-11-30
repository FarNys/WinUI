import type { ComponentPropsWithRef } from 'react'

export function SortIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M3 7l4-4 4 4M7 3v14" />
      <path d="M9 13l4 4 4-4m-4 4V3" />
    </svg>
  )
}
