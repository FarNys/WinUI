import type { ComponentPropsWithRef } from 'react'

export function PlayIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path fill="currentColor" d="M6 3.8a1 1 0 0 1 1.53-.85l9 5.7a1.6 1.6 0 0 1 0 2.7l-9 5.7A1 1 0 0 1 6 16.2z" />
    </svg>
  )
}
