import type { ComponentPropsWithRef } from 'react'

export type ProgressValueProps = Omit<ComponentPropsWithRef<'div'>,
  'aria-valuemax' | 'aria-valuemin' | 'aria-valuenow' | 'children' | 'role'> & {
  min?: number
  max?: number
  /** Omit the value or pass null to indicate progress of unknown duration. */
  value?: number | null
}

export function normalizeProgress(value: number | null, min: number, max: number) {
  if (!Number.isFinite(min) || !Number.isFinite(max) || min >= max) {
    min = 0
    max = 100
  }

  return {
    min,
    max,
    value: value !== null && Number.isFinite(value) ? Math.min(max, Math.max(min, value)) : null,
  }
}
