import { cn } from 'cn'
import { ScrollView } from '@/components/primitives/ScrollView'

export type HeatMapChartProps = {
  label: string
  rowHeading: string
  columns: readonly string[]
  rows: readonly { label: string; values: readonly (number | null)[] }[]
  domain: readonly [min: number, max: number]
  midpoint?: number
  color?: 'accent' | 'success'
  formatValue?: (value: number) => string
  className?: string
}

const positiveColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  success: 'var(--color-SystemFillColorSuccess)',
} as const

const intensities = [0, 16, 30, 44, 100] as const
const surface = 'var(--color-SolidBackgroundFillColorBase)'
const emptyPattern = 'bg-[repeating-linear-gradient(135deg,transparent_0_3px,var(--color-ControlAltFillColorTertiary)_3px_4px)]'
const rowHeadingStyles = 'sticky start-0 z-10 whitespace-nowrap bg-SolidBackgroundFillColorTertiary bg-linear-to-b from-CardBackgroundFillColorDefault to-CardBackgroundFillColorDefault px-2 text-start font-semibold text-TextFillColorSecondary'
const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })

function isReading(value: number | null | undefined): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

export function HeatMapChart({
  label,
  rowHeading,
  columns,
  rows,
  domain: [min, max],
  midpoint,
  color = 'accent',
  formatValue = (value) => numberFormat.format(value),
  className,
}: HeatMapChartProps) {
  const center = midpoint !== undefined && midpoint > min && midpoint < max ? midpoint : undefined
  const hasMissing = rows.some(({ values }) => columns.some((_, index) => !isReading(values[index])))

  function getColor(value: number) {
    const belowCenter = center !== undefined && value < center
    const anchor = center ?? min
    const range = belowCenter ? anchor - min : max - anchor
    const strength = range > 0 ? Math.min(1, Math.max(0, (belowCenter ? anchor - value : value - anchor) / range)) : 0
    const intensity = intensities[Math.round(strength * (intensities.length - 1))]
    const tone = belowCenter ? 'var(--color-SystemFillColorCaution)' : positiveColors[color]

    return {
      backgroundColor: `color-mix(in srgb, ${tone} ${intensity}%, ${surface})`,
      color: intensity === 100 ? 'var(--color-TextOnAccentFillColorPrimary)' : 'var(--color-TextFillColorPrimary)',
    }
  }

  const scaleValues = center === undefined
    ? intensities.map((_, index) => min + (max - min) * index / (intensities.length - 1))
    : [min, (min + center) / 2, center, (center + max) / 2, max]

  if (rows.length === 0 || columns.length === 0) {
    return <p role="status" className={cn('py-8 text-center text-TextFillColorSecondary', className)}>No data to display.</p>
  }

  return (
    <figure className={cn('min-w-0 space-y-3', className)}>
      <ScrollView orientation="horizontal" aria-label={`${label} viewport`} className="w-full max-w-full" scrollbarVisibility="visible">
        <table aria-label={label} className="w-full border-separate border-spacing-1 text-center typography-caption tabular-nums">
          <thead>
            <tr>
              <th scope="col" className={rowHeadingStyles}>
                {rowHeading}
              </th>
              {columns.map((column) => (
                <th scope="col" key={column} className="whitespace-nowrap px-1 pb-1 font-semibold text-TextFillColorSecondary">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(({ label: rowLabel, values }) => (
              <tr key={rowLabel}>
                <th scope="row" className={rowHeadingStyles}>{rowLabel}</th>
                {columns.map((column, index) => {
                  const value = values[index]
                  const reading = isReading(value)

                  return (
                    <td key={column} aria-label={reading ? undefined : 'No data'} className="p-0">
                      <span
                        aria-hidden={reading ? undefined : true}
                        className={cn(
                          'grid min-h-8 min-w-9 place-items-center whitespace-nowrap rounded-sm border border-ControlStrokeColorDefault px-1 font-semibold motion-safe:transition-colors motion-safe:duration-150',
                          !reading && emptyPattern,
                        )}
                        style={reading ? getColor(value) : undefined}
                      >
                        {reading ? formatValue(value) : '–'}
                      </span>
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollView>
      <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 typography-caption text-TextFillColorSecondary">
        <div className="flex items-center gap-2 tabular-nums">
          <span>{formatValue(min)}</span>
          <span aria-hidden="true" className="flex gap-0.5">
            {scaleValues.map((value, index) => (
              <span key={index} className="size-3 rounded-xs border border-ControlStrokeColorDefault" style={getColor(value)} />
            ))}
          </span>
          <span>{formatValue(max)}</span>
        </div>
        {hasMissing && (
          <span className="flex items-center gap-2">
            <span aria-hidden="true" className={cn('size-3 rounded-xs border border-ControlStrokeColorDefault', emptyPattern)} />
            No data
          </span>
        )}
      </figcaption>
    </figure>
  )
}
