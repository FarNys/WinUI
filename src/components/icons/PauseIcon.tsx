import type { ComponentPropsWithRef } from 'react'

export function PauseIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <rect x="5" y="3" width="3.5" height="14" rx="1" fill="currentColor" />
      <rect x="11.5" y="3" width="3.5" height="14" rx="1" fill="currentColor" />
    </svg>
  )
}
