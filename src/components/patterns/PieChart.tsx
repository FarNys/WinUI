import { cn } from 'cn'
import { Pie, PieChart as RechartsPieChart, ResponsiveContainer, Sector, Tooltip } from 'recharts'
import { ChartLegend } from './ChartLegend'
import { useChartLegend, type ChartLegendMode } from './useChartLegend'

const sliceColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  success: 'var(--color-SystemFillColorSuccess)',
  caution: 'var(--color-SystemFillColorCaution)',
  critical: 'var(--color-SystemFillColorCritical)',
  neutral: 'var(--color-TextFillColorSecondary)',
} as const

type PieSlice = {
  id: string
  label: string
  value: number
  color: keyof typeof sliceColors
}

export type PieChartProps = {
  label: string
  data: readonly PieSlice[]
  variant?: 'pie' | 'donut'
  legendMode?: Extract<ChartLegendMode, 'static' | 'highlight'>
  totalLabel?: string
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const percentFormat = new Intl.NumberFormat(undefined, { style: 'percent', maximumFractionDigits: 1 })

export function PieChart({
  label,
  data,
  variant = 'pie',
  legendMode = 'static',
  totalLabel = 'Total',
  formatValue = (value) => numberFormat.format(value),
  className,
}: PieChartProps) {
  const slices = data
    .filter(({ value }) => Number.isFinite(value) && value > 0)
    .map((slice) => ({ ...slice, fill: sliceColors[slice.color] }))
  const total = slices.reduce((sum, { value }) => sum + value, 0)
  const legend = useChartLegend(legendMode, slices.map(({ id }) => id))
  const selectedSlice = slices.find(({ id }) => legend.getState(id) === 'highlighted')
  const donut = variant === 'donut'

  if (slices.length === 0 || !Number.isFinite(total)) {
    return (
      <p role="status" className={cn('grid min-h-60 place-items-center typography-body text-TextFillColorSecondary', className)}>
        No data to display.
      </p>
    )
  }

  return (
    <figure aria-label={label} className={cn('@container min-w-0', className)}>
      <div className="grid items-center gap-4 @min-[34rem]:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        <div className="relative mx-auto aspect-square w-full max-w-60 [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <RechartsPieChart title={label} accessibilityLayer margin={{ top: 0, right: 0, bottom: 0, left: 0 }}>
              <Tooltip
                isAnimationActive={false}
                wrapperStyle={{ zIndex: 1 }}
                content={({ active, payload }) => {
                  const slice = active && slices.find(({ id }) => id === payload[0]?.name)
                  if (!slice) return null

                  return (
                    <div className="max-w-40 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md" role="status">
                      <p className="wrap-anywhere font-semibold">{slice.label}</p>
                      <p className="tabular-nums text-TextFillColorSecondary">
                        {formatValue(slice.value)} · {percentFormat.format(slice.value / total)}
                      </p>
                    </div>
                  )
                }}
              />
              <Pie
                data={slices}
                dataKey="value"
                nameKey="id"
                innerRadius={donut ? '64%' : 0}
                outerRadius="92%"
                startAngle={90}
                endAngle={-270}
                stroke="var(--color-SolidBackgroundFillColorBase)"
                strokeWidth={slices.length > 1 ? 2 : 0}
                isAnimationActive={false}
                shape={(sector) => (
                  <Sector
                    {...sector}
                    className={cn(
                      'motion-safe:transition-opacity motion-safe:duration-[83ms] motion-safe:ease-linear',
                      selectedSlice && slices[sector.index]?.id !== selectedSlice.id && 'opacity-30',
                    )}
                  />
                )}
              />
            </RechartsPieChart>
          </ResponsiveContainer>
          {donut && (
            <div className="pointer-events-none absolute inset-0 grid place-items-center" aria-live={legendMode === 'highlight' ? 'polite' : undefined}>
              <div className="w-3/5 text-center">
                <p className="wrap-anywhere typography-title tabular-nums">{formatValue(selectedSlice?.value ?? total)}</p>
                <p className="wrap-anywhere typography-caption text-TextFillColorSecondary">{selectedSlice?.label ?? totalLabel}</p>
              </div>
            </div>
          )}
        </div>
        <div className="min-w-0 justify-self-center @min-[34rem]:justify-self-start">
          <ChartLegend
            mode={legendMode}
            items={slices.map(({ id, label: sliceLabel, value, fill }) => ({
              key: id,
              label: `${sliceLabel} · ${formatValue(value)} (${percentFormat.format(value / total)})`,
              marker: <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full" style={{ backgroundColor: fill }} />,
              state: legend.getState(id),
            }))}
            onSelect={legend.select}
          />
        </div>
      </div>
    </figure>
  )
}
