import type { ComponentPropsWithRef } from 'react'

export function MusicNoteIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M8.25 14.5V4.75l8-1.5v9.5m-8 1.75c0 1-1 1.75-2.25 1.75s-2.25-.75-2.25-1.75 1-1.75 2.25-1.75 2.25.75 2.25 1.75Zm8-1.75c0 1-1 1.75-2.25 1.75s-2.25-.75-2.25-1.75 1-1.75 2.25-1.75 2.25.75 2.25 1.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
