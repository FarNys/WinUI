import { cn } from 'cn'
import {
  CartesianGrid,
  Line,
  LineChart as RechartsLineChart,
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

type LineSeries<Key extends string> = {
  dataKey: Key
  label: string
  color?: keyof typeof seriesColors
  dashed?: boolean
}

export type LineChartProps<Point extends object> = {
  label: string
  data: readonly Point[]
  xKey: Extract<keyof Point, string>
  series: readonly LineSeries<Extract<keyof Point, string>>[]
  legendMode?: ChartLegendMode
  curve?: 'linear' | 'monotone' | 'stepAfter'
  showDots?: boolean
  formatValue?: (value: number) => string
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const panelColor = 'var(--color-SolidBackgroundFillColorBase)'
const axisTick = { fill: 'var(--color-TextFillColorSecondary)', fontSize: 12 }

function SeriesMark({ color = 'accent', dashed }: Pick<LineSeries<string>, 'color' | 'dashed'>) {
  return (
    <span
      aria-hidden="true"
      className={cn('w-4 shrink-0 border-t-2', dashed && 'border-dashed')}
      style={{ borderColor: seriesColors[color] }}
    />
  )
}

export function LineChart<Point extends object>({
  label,
  data,
  xKey,
  series,
  legendMode = 'static',
  curve = 'linear',
  showDots = false,
  formatValue = (value) => numberFormat.format(value),
  className,
}: LineChartProps<Point>) {
  const legend = useChartLegend(legendMode, series.map(({ dataKey }) => dataKey))
  const chartSeries = series.map((line) => ({ ...line, state: legend.getState(line.dataKey) }))
  const visibleSeries = chartSeries.filter(({ state }) => state !== 'hidden')
  const allSeriesHidden = chartSeries.length > 0 && visibleSeries.length === 0

  return (
    <div className={cn('min-w-0 space-y-3', className)}>
      {chartSeries.length > 0 && (
        <ChartLegend
          mode={legendMode}
          items={chartSeries.map(({ dataKey, label: seriesLabel, color, dashed, state }) => ({
            key: dataKey,
            label: seriesLabel,
            marker: <SeriesMark color={color} dashed={dashed} />,
            state,
          }))}
          onSelect={legend.select}
        />
      )}
      <div className="relative h-52 min-w-0 [&_.recharts-surface:focus-visible]:rounded-sm [&_.recharts-surface:focus-visible]:outline-2 [&_.recharts-surface:focus-visible]:-outline-offset-2 [&_.recharts-surface:focus-visible]:outline-FocusStrokeColorOuter">
        {data.length === 0 ? (
          <p role="status" className="grid h-full place-items-center typography-body text-TextFillColorSecondary">
            No data to display.
          </p>
        ) : (
          <ResponsiveContainer width="100%" height="100%" minWidth={0}>
            <RechartsLineChart data={data} title={label} accessibilityLayer margin={{ top: 8, right: 12, bottom: 0, left: 0 }}>
              <CartesianGrid vertical={false} stroke="var(--color-DividerStrokeColorDefault)" strokeDasharray="3 4" />
              <XAxis dataKey={xKey} tick={axisTick} tickLine={false} axisLine={false} tickMargin={10} minTickGap={18} />
              <YAxis includeHidden width="auto" tick={axisTick} tickLine={false} axisLine={false} tickMargin={10} tickCount={5} tickFormatter={formatValue} />
              <Tooltip
                cursor={{ stroke: 'var(--color-ControlStrongStrokeColorDefault)', strokeDasharray: '3 4' }}
                isAnimationActive={false}
                filterNull={false}
                content={({ active, label: pointLabel, payload }) => {
                  if (!active || payload.length === 0 || allSeriesHidden) return null

                  return (
                    <div className="max-w-56 space-y-2 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md" role="status">
                      <p className="font-semibold">{pointLabel}</p>
                      <dl className="space-y-1">
                        {visibleSeries.map(({ dataKey, label: seriesLabel, color, dashed }) => {
                          const value = payload.find((entry) => entry.dataKey === dataKey)?.value

                          return (
                            <div key={dataKey} className="flex items-center justify-between gap-4">
                              <dt className="flex items-center gap-2 text-TextFillColorSecondary">
                                <SeriesMark color={color} dashed={dashed} />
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
              {chartSeries.map(({ dataKey, label: seriesLabel, color = 'accent', dashed, state }) => {
                const stroke = seriesColors[color]

                return (
                  <Line
                    key={dataKey}
                    dataKey={dataKey}
                    name={seriesLabel}
                    hide={state === 'hidden'}
                    className={cn('motion-safe:transition-opacity motion-safe:duration-150', state === 'muted' && 'opacity-30')}
                    type={curve}
                    stroke={stroke}
                    strokeWidth={state === 'highlighted' ? 3 : 2}
                    strokeDasharray={dashed ? '5 4' : undefined}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    dot={showDots ? { r: 3, fill: panelColor, stroke, strokeWidth: 2 } : false}
                    activeDot={state === 'muted' ? false : { r: 4, fill: stroke, stroke: panelColor, strokeWidth: 2 }}
                    isAnimationActive="auto"
                    animationDuration={250}
                    animationEasing="ease-out"
                  />
                )
              })}
            </RechartsLineChart>
          </ResponsiveContainer>
        )}
        {data.length > 0 && allSeriesHidden && (
          <div className="pointer-events-none absolute inset-3 grid place-items-center">
            <p role="status" className="rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase px-3 py-2 text-center typography-caption text-TextFillColorSecondary">
              Select a series in the legend to show it.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
