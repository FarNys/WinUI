import type { ComponentPropsWithRef } from 'react'

export function VolumeIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M3 8h3l4-3.5v11L6 12H3zm10.5-.5a4 4 0 0 1 0 5m2-7a7 7 0 0 1 0 9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
