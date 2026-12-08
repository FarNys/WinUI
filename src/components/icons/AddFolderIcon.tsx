import type { ComponentPropsWithRef } from 'react'

export function AddFolderIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...props}>
      <path d="M3.5 4.5h4L9 6h7.5a1 1 0 0 1 1 1v8a1 1 0 0 1-1 1h-13a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1Z" />
      <path d="M8 11h5m-2.5-2.5v5" className="stroke-icon-accent" />
    </svg>
  )
}
