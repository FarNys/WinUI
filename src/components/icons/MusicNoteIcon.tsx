import type { ComponentPropsWithRef } from 'react'

export function MusicNoteIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      {filled ? (
        <path d="M16.11 2.51a.75.75 0 0 1 .89.74v9.5c0 1.44-1.35 2.5-3 2.5s-3-1.06-3-2.5 1.35-2.5 3-2.5c.55 0 1.06.12 1.5.33V6.46L9 7.68v6.82C9 15.94 7.65 17 6 17s-3-1.06-3-2.5S4.35 12 6 12c.55 0 1.06.12 1.5.33V4.75a.75.75 0 0 1 .61-.74l8-1.5Z" fill="currentColor" />
      ) : (
        <path d="M8.25 14.5V4.75l8-1.5v9.5m-8 1.75c0 1-1 1.75-2.25 1.75s-2.25-.75-2.25-1.75 1-1.75 2.25-1.75 2.25.75 2.25 1.75Zm8-1.75c0 1-1 1.75-2.25 1.75s-2.25-.75-2.25-1.75 1-1.75 2.25-1.75 2.25.75 2.25 1.75Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </svg>
  )
}
