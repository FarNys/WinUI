import type { ComponentPropsWithRef } from 'react'

export function UndoIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M3.5 4v5.5H9m-5.5 0 3-3a5.5 5.5 0 1 1 4.5 9.5H8.5" />
    </svg>
  )
}
