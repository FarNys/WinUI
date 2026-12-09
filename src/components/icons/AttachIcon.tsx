import type { ComponentPropsWithRef } from 'react'

export function AttachIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="m4.5 10 5.85-5.85a3.5 3.5 0 0 1 4.95 4.95l-6.72 6.72a2 2 0 0 1-2.83-2.83l6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  )
}
