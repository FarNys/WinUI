import { cn } from 'cn'
import { useId } from 'react'
import {
  Area,
  AreaChart as RechartsAreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ChartLegend } from './ChartLegend'
import { useChartLegend, type ChartLegendMode } from './useChartLegend'

const seriesColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  neutral: 'var(--color-TextFillColorSecondary)',
  success: 'var(--color-SystemFillColorSuccess)',
  caution: 'var(--color-SystemFillColorCaution)',
  critical: 'var(--color-SystemFillColorCritical)',
} as const

type AreaSeries<Key extends string> = {
  dataKey: Key
  label: string
  color?: keyof typeof seriesColors
}

export type AreaChartProps<Point extends object> = {
  label: string
  data: readonly Point[]
  xKey: Extract<keyof Point, string>
  series: readonly AreaSeries<Extract<keyof Point, string>>[]
  stacked?: boolean
  legendMode?: ChartLegendMode
  curve?: 'linear' | 'monotone' | 'stepAfter'
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const panelColor = 'var(--color-SolidBackgroundFillColorBase)'
const axisTick = { fill: 'var(--color-TextFillColorSecondary)', fontSize: 12 }

function AreaMark({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="size-3 shrink-0 rounded-xs border border-current"
      style={{ color, backgroundColor: 'color-mix(in srgb, currentColor 32%, transparent)' }}
    />
  )
}

export function AreaChart<Point extends object>({
  label,
  data,
  xKey,
  series,
  stacked = false,
  legendMode = 'static',
  curve = 'linear',
  formatValue = (value) => numberFormat.format(value),
  className,
}: AreaChartProps<Point>) {
  const chartId = useId()
  const legend = useChartLegend(legendMode, series.map(({ dataKey }) => dataKey))
  const chartSeries = series.map(({ dataKey, label: seriesLabel, color = 'accent' }, index) => ({
    dataKey,
    label: seriesLabel,
    color: seriesColors[color],
    gradientId: `${chartId}-area-${index}`,
    state: legend.getState(dataKey),
  }))
  const visibleSeries = chartSeries.filter(({ state }) => state !== 'hidden')
  const hasData = data.length > 0 && chartSeries.length > 0

  return (
    <div className={cn('min-w-0 space-y-3', className)}>
      {chartSeries.length > 0 && (
        <ChartLegend
          mode={legendMode}
          items={chartSeries.map(({ dataKey, label: seriesLabel, color, state }) => ({
            key: dataKey,
            label: seriesLabel,
            marker: <AreaMark color={color} />,
            state,
          }))}
          onSelect={legend.select}
        />
      )}
      <div className="h-52 min-w-0 [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        {!hasData || visibleSeries.length === 0 ? (
          <p role="status" className="grid h-full place-items-center px-3 text-center typography-body text-TextFillColorSecondary">
            {hasData ? 'Select a series in the legend to show it.' : 'No data to display.'}
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <RechartsAreaChart
              data={data}
              title={label}
              accessibilityLayer
              baseValue={0}
              stackOffset="sign"
              margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
            >
              {!stacked && (
                <defs>
                  {visibleSeries.map(({ color, gradientId }) => (
                    <linearGradient key={gradientId} id={gradientId} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor={color} stopOpacity={0.36} />
                      <stop offset="100%" stopColor={color} stopOpacity={0.06} />
                    </linearGradient>
                  ))}
                </defs>
              )}
              <CartesianGrid vertical={false} stroke="var(--color-DividerStrokeColorDefault)" strokeDasharray="3 4" />
              <XAxis dataKey={xKey} tick={axisTick} tickLine={false} axisLine={false} tickMargin={8} minTickGap={16} interval="preserveStartEnd" />
              <YAxis width="auto" tick={axisTick} tickLine={false} axisLine={false} tickMargin={8} tickCount={5} tickFormatter={formatValue} />
              <Tooltip
                cursor={{ stroke: 'var(--color-ControlStrongStrokeColorDefault)', strokeDasharray: '3 4' }}
                isAnimationActive={false}
                filterNull={false}
                content={({ active, label: pointLabel, payload }) => {
                  if (!active || payload.length === 0) return null

                  return (
                    <div className="max-w-56 space-y-2 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md" role="status">
                      <p className="font-semibold">{pointLabel}</p>
                      <dl className="space-y-1">
                        {visibleSeries.map(({ dataKey, label: seriesLabel, color }) => {
                          const value = payload.find((entry) => entry.dataKey === dataKey)?.value

                          return (
                            <div key={dataKey} className="flex items-center justify-between gap-4">
                              <dt className="flex items-center gap-2 text-TextFillColorSecondary">
                                <AreaMark color={color} />
                                {seriesLabel}
                              </dt>
                              <dd className="text-right font-semibold tabular-nums">
                                {typeof value === 'number' ? formatValue(value) : 'No reading'}
                              </dd>
                            </div>
                          )
                        })}
                      </dl>
                    </div>
                  )
                }}
              />
              {visibleSeries.map(({ dataKey, label: seriesLabel, color, gradientId, state }) => (
                <Area
                  key={dataKey}
                  dataKey={dataKey}
                  name={seriesLabel}
                  className={cn('motion-safe:transition-opacity motion-safe:duration-150', state === 'muted' && 'opacity-30')}
                  type={curve}
                  stackId={stacked ? 'total' : undefined}
                  stroke={color}
                  strokeWidth={state === 'highlighted' ? 3 : 2}
                  strokeLinejoin="round"
                  fill={stacked ? color : `url(#${gradientId})`}
                  fillOpacity={stacked ? 0.32 : 1}
                  activeDot={state === 'muted' ? false : { r: 4, fill: color, stroke: panelColor, strokeWidth: 2 }}
                  isAnimationActive="auto"
                  animationDuration={250}
                  animationEasing="ease-out"
                />
              ))}
            </RechartsAreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  )
}
