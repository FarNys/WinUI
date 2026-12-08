import type { ComponentPropsWithRef } from 'react'

export function CalendarIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      {filled ? (
        <path
          d="M3.5 1h9A2.5 2.5 0 0 1 15 3.5v1H1v-1A2.5 2.5 0 0 1 3.5 1ZM1 5.5h14v7a2.5 2.5 0 0 1-2.5 2.5h-9A2.5 2.5 0 0 1 1 12.5v-7ZM5 7.2a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm3 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm3 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm-6 3a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm3 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Zm3 0a.8.8 0 1 0 0 1.6.8.8 0 0 0 0-1.6Z"
          fill="currentColor"
          fillRule="evenodd"
        />
      ) : (
        <>
          <rect x="1.5" y="1.5" width="13" height="13" rx="2" stroke="currentColor" />
          <path d="M1.5 5h13" stroke="currentColor" />
          <path d="M5 8h.01M8 8h.01M11 8h.01M5 11h.01M8 11h.01M11 11h.01" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
    </svg>
  )
}
