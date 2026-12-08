import type { ComponentPropsWithRef } from 'react'

export function FolderIcon({ filled = false, ...props }: ComponentPropsWithRef<'svg'> & { filled?: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill={filled ? 'currentColor' : 'none'} aria-hidden="true" focusable="false" {...props}>
      <path d="M1.5 4.5a1 1 0 0 1 1-1H6l1.5 1.5h6a1 1 0 0 1 1 1v6a1 1 0 0 1-1 1h-11a1 1 0 0 1-1-1z" stroke="currentColor" strokeLinejoin="round" />
    </svg>
  )
}
