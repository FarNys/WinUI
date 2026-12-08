import type { ComponentPropsWithRef } from 'react'

export function ClockIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true" focusable="false" {...props}>
      {filled ? (
        <path
          d="M8 1.25a6.75 6.75 0 1 1 0 13.5 6.75 6.75 0 0 1 0-13.5ZM8.5 4.5a.5.5 0 0 0-1 0V8c0 .18.09.34.24.43l2.5 1.5a.5.5 0 0 0 .52-.86L8.5 7.72V4.5Z"
          fill="currentColor"
          fillRule="evenodd"
          stroke="none"
        />
      ) : (
        <>
          <circle cx="8" cy="8" r="6.25" />
          <path d="M8 4.5V8l2.5 1.5" strokeLinecap="round" strokeLinejoin="round" />
        </>
      )}
    </svg>
  )
}
