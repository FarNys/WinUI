import type { ReactNode } from 'react'
import { cn } from 'cn'
import { Button } from '@/components/primitives/Button'
import type { ChartLegendMode, ChartSeriesState } from './useChartLegend'

type ChartLegendItem = {
  key: string
  label: string
  marker: ReactNode
  state: ChartSeriesState
}

export function ChartLegend({ items, mode, onSelect }: {
  items: readonly ChartLegendItem[]
  mode: ChartLegendMode
  onSelect: (key: string) => void
}) {
  if (items.length < 2) return null

  const interactive = mode !== 'static'

  return (
    <ul
      aria-label="Chart series"
      className={cn('flex flex-wrap', interactive ? 'gap-1' : 'gap-x-4 gap-y-1 typography-caption text-TextFillColorSecondary')}
    >
      {items.map(({ key, label, marker, state }) => (
        <li key={key} className="min-w-0">
          {interactive ? (
            <Button
              size="small"
              variant={state === 'highlighted' ? 'standard' : 'subtle'}
              aria-pressed={mode === 'toggle' ? state !== 'hidden' : state === 'highlighted'}
              onClick={() => onSelect(key)}
              className="gap-2 typography-caption"
            >
              <span className={cn('inline-flex shrink-0', (state === 'muted' || state === 'hidden') && 'opacity-40')}>{marker}</span>
              <span className={cn(
                'wrap-anywhere',
                state === 'hidden' && 'text-TextFillColorSecondary line-through',
                state === 'muted' && 'text-TextFillColorSecondary',
              )}>{label}</span>
            </Button>
          ) : (
            <span className="flex items-center gap-2">{marker}{label}</span>
          )}
        </li>
      ))}
    </ul>
  )
}
