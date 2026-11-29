import type { ComponentPropsWithRef } from 'react'

const symbols = {
  attention: 'M8 3v10M3.7 5.5l8.6 5M3.7 10.5l8.6-5',
  information: 'M8 4h.01M8 7v5',
  warning: 'M8 4v5M8 12h.01',
}

type StatusIconProps = ComponentPropsWithRef<'svg'> & { symbol: keyof typeof symbols }

export function StatusIcon({ symbol, ...props }: StatusIconProps) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true" focusable="false" {...props}>
      <path d={symbols[symbol]} stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}
