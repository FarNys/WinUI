import type { ComponentPropsWithRef } from 'react'

export function SkipTrackIcon({ direction, ...props }: ComponentPropsWithRef<'svg'> & {
  direction: 'previous' | 'next'
}) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" focusable="false" {...props}>
      <path
        transform={direction === 'previous' ? 'translate(20) scale(-1 1)' : undefined}
        d="M4 4.65a1 1 0 0 1 1.53-.85l7.35 4.6a1.9 1.9 0 0 1 0 3.2l-7.35 4.6A1 1 0 0 1 4 15.35V4.65ZM15 4a1 1 0 1 1 2 0v12a1 1 0 1 1-2 0V4Z"
      />
    </svg>
  )
}
