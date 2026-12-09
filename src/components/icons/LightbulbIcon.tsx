import type { ComponentPropsWithRef } from 'react'

export function LightbulbIcon(props: ComponentPropsWithRef<'svg'>) {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d="M7.5 14.5h5m-4 3h3m-4-3v-1.25c0-.9-.4-1.4-1-2a5 5 0 1 1 7 0c-.6.6-1 1.1-1 2v1.25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
