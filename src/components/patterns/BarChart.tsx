import { cn } from 'cn'
import {
  Bar,
  BarChart as RechartsBarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  getNiceTickValues,
  type AxisDomain,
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

type BarSeries<Key extends string> = {
  dataKey: Key
  label: string
  color?: keyof typeof seriesColors
}

export type BarChartProps<Point extends object> = {
  label: string
  data: readonly Point[]
  categoryKey: Extract<keyof Point, string>
  series: readonly BarSeries<Extract<keyof Point, string>>[]
  orientation?: 'vertical' | 'horizontal'
  stacked?: boolean
  legendMode?: ChartLegendMode
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const tickCount = 5
const valueDomain: AxisDomain = ([min, max]) => {
  const ticks = getNiceTickValues([Math.min(0, min), Math.max(0, max)], tickCount)
  return [ticks[0], ticks[ticks.length - 1]]
}
const axisProps = {
  tick: { fill: 'var(--color-TextFillColorSecondary)', fontSize: 12 },
  axisLine: false,
  tickLine: false,
  tickMargin: 8,
}

function BarMark({ fill }: { fill?: string }) {
  return <span aria-hidden="true" className="size-2.5 shrink-0 rounded-xs" style={{ backgroundColor: fill }} />
}

export function BarChart<Point extends object>({
  label,
  data,
  categoryKey,
  series,
  orientation = 'vertical',
  stacked = false,
  legendMode = 'static',
  formatValue = (value) => numberFormat.format(value),
  className,
}: BarChartProps<Point>) {
  const horizontal = orientation === 'horizontal'
  const legend = useChartLegend(legendMode, series.map(({ dataKey }) => dataKey))
  const chartSeries = series.map(({ dataKey, label: seriesLabel, color = 'accent' }) => ({
    dataKey,
    label: seriesLabel,
    fill: seriesColors[color],
    state: legend.getState(dataKey),
  }))
  const hasData = data.length > 0 && chartSeries.length > 0
  const allSeriesHidden = hasData && chartSeries.every(({ state }) => state === 'hidden')
  const categoryAxis = { ...axisProps, type: 'category' as const, dataKey: categoryKey }
  const valueAxis = { ...axisProps, type: 'number' as const, domain: valueDomain, tickCount, tickFormatter: formatValue }

  return (
    <div className={cn('min-w-0 space-y-3', className)}>
      {chartSeries.length > 0 && (
        <ChartLegend
          mode={legendMode}
          items={chartSeries.map(({ dataKey, label: seriesLabel, fill, state }) => ({
            key: dataKey,
            label: seriesLabel,
            marker: <BarMark fill={fill} />,
            state,
          }))}
          onSelect={legend.select}
        />
      )}
      <div className="h-56 min-w-0 [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        {hasData && !allSeriesHidden ? (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <RechartsBarChart
              data={data}
              title={label}
              accessibilityLayer
              layout={horizontal ? 'vertical' : 'horizontal'}
              stackOffset="sign"
              barCategoryGap="22%"
              maxBarSize={horizontal ? 24 : 36}
              margin={{ top: 8, right: 16, bottom: 0, left: 0 }}
            >
              <CartesianGrid horizontal={!horizontal} vertical={horizontal} stroke="var(--color-DividerStrokeColorDefault)" strokeDasharray="3 4" />
              <XAxis {...(horizontal ? valueAxis : categoryAxis)} minTickGap={8} />
              <YAxis {...(horizontal ? categoryAxis : valueAxis)} width="auto" />
              <Tooltip
                cursor={{ fill: 'var(--color-SubtleFillColorSecondary)' }}
                isAnimationActive={false}
                content={({ active, label: category, payload }) => {
                  if (!active || payload.length === 0) return null

                  return (
                    <div className="max-w-56 space-y-2 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md" role="status">
                      <p className="font-semibold">{category}</p>
                      <dl className="space-y-1">
                        {payload.map(({ dataKey, name, value, color }) => (
                          <div key={String(dataKey)} className="flex items-center justify-between gap-4">
                            <dt className="flex items-center gap-2 text-TextFillColorSecondary">
                              <BarMark fill={color} />
                              {name}
                            </dt>
                            <dd className="font-semibold tabular-nums">{typeof value === 'number' ? formatValue(value) : value}</dd>
                          </div>
                        ))}
                      </dl>
                    </div>
                  )
                }}
              />
              {chartSeries.map(({ dataKey, label: seriesLabel, fill, state }) => (
                <Bar
                  key={dataKey}
                  dataKey={dataKey}
                  name={seriesLabel}
                  fill={fill}
                  hide={state === 'hidden'}
                  stackId={stacked ? 'total' : undefined}
                  radius={stacked ? 0 : 2}
                  className={cn('motion-safe:transition-opacity motion-safe:duration-150', state === 'muted' && 'opacity-30')}
                  isAnimationActive="auto"
                  animationBegin={0}
                  animationDuration={250}
                  animationEasing="ease-out"
                />
              ))}
            </RechartsBarChart>
          </ResponsiveContainer>
        ) : (
          <p role="status" className="grid h-full place-items-center px-3 text-center typography-body text-TextFillColorSecondary">
            {hasData ? 'Select a series in the legend to show it.' : 'No data to display.'}
          </p>
        )}
      </div>
    </div>
  )
}
