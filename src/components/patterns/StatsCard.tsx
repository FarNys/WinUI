import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import type { ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { Badge } from '@/components/primitives/Badge'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { StatsCardChart, type StatsChartData } from './StatsCardChart'

type StatsCardVariant =
  | { variant?: 'simple' }
  | { variant: 'icon'; icon: ReactNode }
  | {
      variant: 'comparison'
      change: {
        value: string
        period: string
        tone: 'positive' | 'negative' | 'neutral'
        direction?: 'up' | 'down'
        previousValue?: string
      }
    }
  | { variant: 'progress'; progress: { value: number; goal: string; detail?: string } }
  | { variant: 'chart'; chart: StatsChartData }

export type StatsCardProps = StatsCardVariant & {
  label: string
  value: string
  className?: string
}

const changeColors = { positive: 'success', negative: 'danger', neutral: 'informative' } as const
const cardStyles = cva('flex min-w-0 flex-col gap-3 p-3 @md:p-4', {
  variants: {
    variant: {
      simple: '',
      icon: 'bg-LayerFillColorDefault',
      comparison: 'pb-3 @md:pb-3',
      progress: '',
      chart: '',
    },
  },
})

export function StatsCard(props: StatsCardProps) {
  const { label, value, variant, className } = props

  return (
    <Card className={cn(cardStyles({ variant }), className)}>
      <dl className="min-w-0 space-y-2 wrap-anywhere">
        <dt className={cn('typography-body-strong text-TextFillColorSecondary', variant === 'icon' && 'flex items-center gap-2')}>
          {variant === 'icon' && (
            <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-md bg-AccentFillColorDefault/10 text-AccentTextFillColorPrimary forced-colors:border [&>svg]:size-4">
              {props.icon}
            </span>
          )}
          <span className="min-w-0">{label}</span>
        </dt>
        <dd className={cn('typography-title tabular-nums', (variant === undefined || variant === 'simple') && '@3xl:typography-title-large')}>
          {value}
        </dd>
      </dl>

      {variant === 'comparison' && (
        <div className="mt-auto flex flex-col items-start gap-2 rounded-md bg-SubtleFillColorSecondary px-2 py-1.5 @md:flex-row @md:flex-wrap @md:items-center @md:justify-between">
          <span className="min-w-0 wrap-anywhere typography-caption text-TextFillColorSecondary">
            {props.change.period}
            {props.change.previousValue !== undefined && (
              <strong className="block font-semibold text-TextFillColorPrimary tabular-nums">{props.change.previousValue}</strong>
            )}
          </span>
          <Badge
            color={changeColors[props.change.tone]}
            size="xsmall"
            variant="tint"
            shape="rounded"
            className="tabular-nums"
            startIcon={props.change.direction && <ArrowUpIcon className={props.change.direction === 'down' ? 'rotate-180' : undefined} />}
          >
            {props.change.value}
          </Badge>
        </div>
      )}

      {variant === 'progress' && (
        <div className="mt-auto space-y-2 border-t border-DividerStrokeColorDefault pt-3">
          <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1 typography-caption text-TextFillColorSecondary">
            <span className="min-w-0 wrap-anywhere">Goal {props.progress.goal}</span>
            <strong className="font-semibold text-TextFillColorPrimary tabular-nums">{props.progress.value}%</strong>
          </div>
          <ProgressBar
            value={props.progress.value}
            aria-label={`${label} progress toward ${props.progress.goal}`}
            aria-valuetext={`${props.progress.value}% of goal`}
          />
          {props.progress.detail && <p className="typography-caption text-TextFillColorSecondary">{props.progress.detail}</p>}
        </div>
      )}

      {variant === 'chart' && <StatsCardChart label={label} chart={props.chart} />}
    </Card>
  )
}
