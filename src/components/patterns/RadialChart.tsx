import { cn } from 'cn'
import { PolarAngleAxis, RadialBar, RadialBarChart, ResponsiveContainer } from 'recharts'
import { ChartLegend } from './ChartLegend'
import { useChartLegend } from './useChartLegend'

const seriesColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  neutral: 'var(--color-TextFillColorSecondary)',
  success: 'var(--color-SystemFillColorSuccess)',
  caution: 'var(--color-SystemFillColorCaution)',
  critical: 'var(--color-SystemFillColorCritical)',
} as const

type RadialChartItem = {
  id: string
  label: string
  value: number
  color?: keyof typeof seriesColors
}

export type RadialChartProps = {
  label: string
  data: readonly RadialChartItem[]
  max?: number
  layout?: 'rings' | 'stacked'
  shape?: 'circle' | 'semicircle'
  legendMode?: 'static' | 'highlight'
  summary?: { value: string; label: string }
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const track = { fill: 'var(--color-ControlAltFillColorTertiary)' }
const chartMargin = { top: 0, right: 0, bottom: 0, left: 0 }
const barMotion = { isAnimationActive: 'auto', animationDuration: 250, animationEasing: 'ease-out' } as const

export function RadialChart({
  label,
  data,
  max,
  layout = 'rings',
  shape = 'circle',
  legendMode = 'static',
  summary,
  formatValue = (value) => numberFormat.format(value),
  className,
}: RadialChartProps) {
  const validData = data.filter(({ value }) => Number.isFinite(value) && value >= 0)
  const legend = useChartLegend(legendMode, validData.map(({ id }) => id))
  const items = validData.map((item) => {
    const state = legend.getState(item.id)
    return {
      ...item,
      state,
      fill: seriesColors[item.color ?? 'accent'],
      fillOpacity: state === 'muted' ? 0.3 : 1,
    }
  })
  const stacked = layout === 'stacked'
  const semicircle = shape === 'semicircle'
  const total = items.reduce((sum, { value }) => sum + value, 0)
  const largest = items.reduce((largest, { value }) => Math.max(largest, value), 0)
  const limit = max !== undefined && Number.isFinite(max) && max > 0 ? max : stacked ? total : 100
  const domainMax = Math.max(limit, stacked ? total : largest) || 1
  const selected = items.find(({ state }) => state === 'highlighted')
  const centerItem = selected ?? (items.length === 1 ? items[0] : undefined)
  const center = centerItem && (selected || !summary)
    ? { value: formatValue(centerItem.value), label: centerItem.label }
    : summary

  return (
    <figure aria-label={label} className={cn('min-w-0 space-y-3', className)}>
      {items.length === 0 ? (
        <p role="status" className="py-8 text-center text-TextFillColorSecondary">No data to display.</p>
      ) : (
        <div className={cn('relative mx-auto w-full max-w-56 overflow-clip', semicircle ? 'aspect-[2/1]' : 'aspect-square')}>
          <div aria-hidden="true" className="absolute inset-x-0 top-0 aspect-square">
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <RadialBarChart<(typeof items)[number] | number[]>
                data={stacked ? [items.map(({ value }) => value)] : items}
                startAngle={semicircle ? 180 : 90}
                endAngle={semicircle ? 0 : -270}
                innerRadius={stacked || items.length === 1 ? '74%' : '52%'}
                outerRadius="98%"
                margin={chartMargin}
                accessibilityLayer={false}
                className="[&_.recharts-sector]:motion-safe:transition-[fill-opacity] [&_.recharts-sector]:motion-safe:duration-100"
              >
                <PolarAngleAxis type="number" domain={[0, domainMax]} tick={false} axisLine={false} />
                {stacked ? items.map(({ id, fill, fillOpacity }, index) => (
                  <RadialBar
                    key={id}
                    dataKey={String(index)}
                    stackId="total"
                    fill={fill}
                    fillOpacity={fillOpacity}
                    stroke="var(--color-CardBackgroundFillColorDefault)"
                    strokeWidth={2}
                    {...barMotion}
                  />
                )) : (
                  <RadialBar dataKey="value" cornerRadius={4} background={track} {...barMotion} />
                )}
              </RadialBarChart>
            </ResponsiveContainer>
          </div>
          <div
            aria-live="polite"
            aria-atomic="true"
            className={cn(
              'pointer-events-none absolute left-1/2 w-[56%] -translate-x-1/2 text-center',
              semicircle ? 'bottom-0' : 'top-1/2 -translate-y-1/2',
            )}
          >
            {center && (
              <>
                <p className="typography-title tabular-nums">{center.value}</p>
                <p className="wrap-anywhere typography-caption text-TextFillColorSecondary">{center.label}</p>
              </>
            )}
          </div>
        </div>
      )}
      {items.length > 1 && (
        <ChartLegend
          mode={legendMode}
          items={items.map(({ id, label: itemLabel, value, fill, state }) => ({
            key: id,
            label: `${itemLabel} ${formatValue(value)}`,
            state,
            marker: <span aria-hidden="true" className="size-2 shrink-0 rounded-full" style={{ backgroundColor: fill }} />,
          }))}
          onSelect={legend.select}
        />
      )}
    </figure>
  )
}
