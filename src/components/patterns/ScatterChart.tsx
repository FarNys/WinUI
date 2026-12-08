import { useId, useState, type KeyboardEvent } from 'react'
import { cn } from 'cn'
import {
  CartesianGrid,
  ResponsiveContainer,
  Scatter,
  ScatterChart as RechartsScatterChart,
  Symbols,
  Tooltip,
  XAxis,
  YAxis,
  ZAxis,
} from 'recharts'
import { ChartLegend } from './ChartLegend'
import { useChartLegend, type ChartLegendMode } from './useChartLegend'

const seriesColors = {
  accent: 'var(--color-AccentFillColorDefault)',
  success: 'var(--color-SystemFillColorSuccess)',
  caution: 'var(--color-SystemFillColorCaution)',
  critical: 'var(--color-SystemFillColorCritical)',
  neutral: 'var(--color-TextFillColorSecondary)',
} as const

type ScatterPoint = { label: string; x: number; y: number; size?: number }

type ScatterSeries = {
  key: string
  label: string
  data: readonly ScatterPoint[]
  color?: keyof typeof seriesColors
  shape?: 'circle' | 'diamond' | 'square'
}

export type ScatterChartProps = {
  label: string
  xLabel: string
  yLabel: string
  sizeLabel?: string
  series: readonly ScatterSeries[]
  legendMode?: ChartLegendMode
  className?: string
}

const numberFormat = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 })
const axisTick = { fill: 'var(--color-TextFillColorSecondary)', fontSize: 12 }
const axisStroke = 'var(--color-DividerStrokeColorDefault)'
const markerStroke = 'var(--color-SolidBackgroundFillColorBase)'

function SeriesMark({ color = 'accent', shape = 'circle' }: Pick<ScatterSeries, 'color' | 'shape'>) {
  return (
    <span
      aria-hidden="true"
      className={cn('size-2 shrink-0', shape === 'circle' && 'rounded-full', shape === 'diamond' && 'rotate-45')}
      style={{ backgroundColor: seriesColors[color] }}
    />
  )
}

function PointDetails({ pointLabel, series, values }: {
  pointLabel?: string
  series?: ScatterSeries
  values: readonly { label: string; value: number }[]
}) {
  return (
    <div role="status" className="w-max max-w-56 space-y-2 rounded-md border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorBase px-3 py-2 typography-caption shadow-md">
      {series && (
        <p className="flex items-center gap-2 text-TextFillColorSecondary">
          <SeriesMark color={series.color} shape={series.shape} />{series.label}
        </p>
      )}
      {pointLabel && <p className="font-semibold">{pointLabel}</p>}
      <dl className="space-y-1">
        {values.map(({ label: valueLabel, value }, index) => (
          <div key={index} className="flex items-center justify-between gap-4">
            <dt className="text-TextFillColorSecondary">{valueLabel}</dt>
            <dd className="font-semibold tabular-nums">{numberFormat.format(value)}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function ScatterChart({ label, xLabel, yLabel, sizeLabel, series, legendMode = 'static', className }: ScatterChartProps) {
  const chartId = useId()
  const [keyboardIndex, setKeyboardIndex] = useState<number>()
  const plotSeries = series.filter(({ data }) => data.length > 0)
  const legend = useChartLegend(legendMode, plotSeries.map(({ key }) => key))
  const chartSeries = plotSeries.map((item, index) => ({
    ...item,
    id: `${chartId}-series-${index}`,
    state: legend.getState(item.key),
  }))
  const allSeriesHidden = chartSeries.length > 0 && chartSeries.every(({ state }) => state === 'hidden')
  const visiblePoints = chartSeries.flatMap((item) => item.state === 'hidden' ? [] : item.data.map((point, index) => ({ item, point, index })))
  const keyboardPoint = keyboardIndex === undefined ? undefined : visiblePoints[keyboardIndex]
  let keyboardDetailsPosition = 'end-2 top-2'
  if (keyboardPoint) {
    let minX = Infinity
    let maxX = -Infinity
    for (const { data } of chartSeries) {
      for (const { x } of data) {
        minX = Math.min(minX, x)
        maxX = Math.max(maxX, x)
      }
    }
    if (keyboardPoint.point.x > (minX + maxX) / 2) keyboardDetailsPosition = 'start-2 top-2'
  }

  function navigatePoints(event: KeyboardEvent<HTMLDivElement>) {
    const lastIndex = visiblePoints.length - 1
    switch (event.key) {
      case 'ArrowLeft':
        setKeyboardIndex((current) => Math.max(0, (current ?? visiblePoints.length) - 1))
        break
      case 'ArrowRight':
        setKeyboardIndex((current) => Math.min(lastIndex, (current ?? -1) + 1))
        break
      case 'Home':
        setKeyboardIndex(0)
        break
      case 'End':
        setKeyboardIndex(lastIndex)
        break
      case 'Escape':
        if (keyboardIndex === undefined) return
        setKeyboardIndex(undefined)
        break
      default:
        return
    }
    event.preventDefault()
  }

  return (
    <div className={cn('min-w-0 space-y-3', className)}>
      <ChartLegend
        mode={legendMode}
        items={chartSeries.map(({ key, label: seriesLabel, color, shape, state }) => ({
          key,
          label: seriesLabel,
          marker: <SeriesMark color={color} shape={shape} />,
          state,
        }))}
        onSelect={legend.select}
      />
      <div>
        <p className="typography-caption text-TextFillColorSecondary">{yLabel}</p>
        <p id={`${chartId}-help`} className="sr-only">Use the left and right arrow keys to inspect points. Press Escape to dismiss details.</p>
        <div
          className="relative h-52 min-w-0 rounded-sm focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
          role={visiblePoints.length ? 'application' : undefined}
          aria-label={visiblePoints.length ? label : undefined}
          aria-describedby={visiblePoints.length ? `${chartId}-help` : undefined}
          tabIndex={visiblePoints.length ? 0 : undefined}
          onKeyDown={visiblePoints.length ? navigatePoints : undefined}
          onFocus={(event) => {
            if (event.currentTarget.matches(':focus-visible')) setKeyboardIndex(0)
          }}
          onBlur={() => setKeyboardIndex(undefined)}
          onPointerMove={keyboardPoint ? () => setKeyboardIndex(undefined) : undefined}
        >
          {chartSeries.length === 0 ? (
            <p role="status" className="grid h-full place-items-center typography-body text-TextFillColorSecondary">No data to display.</p>
          ) : (
            <ResponsiveContainer width="100%" height="100%" minWidth={0}>
              <RechartsScatterChart accessibilityLayer={false} margin={{ top: 12, right: 12, bottom: 0, left: 0 }}>
                <CartesianGrid stroke={axisStroke} strokeDasharray="3 4" />
                <XAxis type="number" dataKey="x" name={xLabel} domain={['auto', 'auto']} includeHidden padding={{ left: 12, right: 12 }} tick={axisTick} tickLine={false} axisLine={false} tickMargin={8} tickCount={5} tickFormatter={numberFormat.format} />
                <YAxis type="number" dataKey="y" name={yLabel} domain={['auto', 'auto']} includeHidden padding={{ top: 12, bottom: 12 }} width="auto" tick={axisTick} tickLine={false} axisLine={false} tickMargin={8} tickCount={5} tickFormatter={numberFormat.format} />
                {sizeLabel && <ZAxis type="number" dataKey="size" name={sizeLabel} domain={[0, 'dataMax']} range={[0, 480]} />}
                <Tooltip
                  cursor={{ stroke: 'var(--color-ControlStrongStrokeColorDefault)', strokeDasharray: '3 4' }}
                  active={keyboardPoint ? false : undefined}
                  isAnimationActive={false}
                  content={({ active, payload }) => {
                    const entry = payload[0]
                    if (!active || !entry || allSeriesHidden) return null

                    const item = chartSeries.find(({ id }) => id === entry.graphicalItemId)
                    const point: unknown = entry.payload
                    const pointLabel = point !== null && typeof point === 'object' && 'label' in point && typeof point.label === 'string'
                      ? point.label
                      : undefined

                    return (
                      <PointDetails
                        pointLabel={pointLabel}
                        series={chartSeries.length > 1 ? item : undefined}
                        values={payload.flatMap(({ name, value }) => typeof value === 'number' ? [{ label: String(name), value }] : [])}
                      />
                    )
                  }}
                />
                {chartSeries.map(({ key, id, label: seriesLabel, data, color = 'accent', shape = 'circle', state }) => (
                  <Scatter
                    key={key}
                    id={id}
                    name={seriesLabel}
                    data={data}
                    shape={(symbol) => {
                      const selected = keyboardPoint?.item.key === key && keyboardPoint.index === symbol.index
                      return (
                        <Symbols
                          {...symbol}
                          type={shape}
                          className="hover:fill-opacity-100 hover:stroke-FocusStrokeColorOuter"
                          stroke={selected ? 'var(--color-FocusStrokeColorOuter)' : markerStroke}
                          strokeWidth={selected ? 2 : 1}
                        />
                      )
                    }}
                    hide={state === 'hidden'}
                    className={cn('motion-safe:transition-opacity motion-safe:duration-150', state === 'muted' && 'opacity-30')}
                    fill={seriesColors[color]}
                    fillOpacity={sizeLabel ? 0.72 : 0.95}
                    isAnimationActive="auto"
                    animationDuration={250}
                    animationEasing="ease-out"
                  />
                ))}
              </RechartsScatterChart>
            </ResponsiveContainer>
          )}
          {keyboardPoint && (
            <div className={cn('pointer-events-none absolute', keyboardDetailsPosition)}>
              <PointDetails
                pointLabel={keyboardPoint.point.label}
                series={chartSeries.length > 1 ? keyboardPoint.item : undefined}
                values={[
                  { label: xLabel, value: keyboardPoint.point.x },
                  { label: yLabel, value: keyboardPoint.point.y },
                  ...(sizeLabel && keyboardPoint.point.size !== undefined ? [{ label: sizeLabel, value: keyboardPoint.point.size }] : []),
                ]}
              />
            </div>
          )}
          {allSeriesHidden && (
            <div className="pointer-events-none absolute inset-3 grid place-items-center">
              <p role="status" className="rounded-md border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase px-3 py-2 text-center typography-caption text-TextFillColorSecondary">
                Select a series in the legend to show it.
              </p>
            </div>
          )}
        </div>
        <p className="text-center typography-caption text-TextFillColorSecondary">{xLabel}</p>
      </div>
    </div>
  )
}
