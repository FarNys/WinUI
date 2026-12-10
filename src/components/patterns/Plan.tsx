import { Collapsible } from '@base-ui/react/collapsible'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { useId } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Badge } from '@/components/primitives/Badge'
import { ProgressBar } from '@/components/primitives/ProgressBar'

const stepMarker = cva('relative grid size-6 shrink-0 place-items-center rounded-full border forced-colors:border-current', {
  variants: {
    status: {
      done: 'border-transparent bg-SystemFillColorSuccessBackground text-SystemFillColorSuccess',
      running: 'border-AccentFillColorDefault bg-AccentFillColorDefault/10 text-AccentFillColorDefault',
      pending: 'border-ControlStrongStrokeColorDefault bg-CardBackgroundFillColorDefault',
    },
  },
})

type PlanStepStatus = NonNullable<VariantProps<typeof stepMarker>['status']>

export type PlanStep = {
  id: string
  title: string
  status: PlanStepStatus
}

export type PlanProps = Pick<Collapsible.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & {
  title: string
  description?: string
  steps: readonly PlanStep[]
  className?: string
}

const statusLabels = { done: 'Done', running: 'In progress', pending: 'Pending' } satisfies Record<PlanStepStatus, string>

export function Plan({ title, description, steps, className, ...openProps }: PlanProps) {
  const titleId = useId()
  const progressId = useId()
  const done = steps.filter(({ status }) => status === 'done').length
  const isComplete = steps.length > 0 && done === steps.length
  const activeStep = steps.find(({ status }) => status === 'running')
  const progressText = steps.length ? `${done} of ${steps.length} done` : 'No steps yet'

  return (
    <Collapsible.Root
      {...openProps}
      className={cn('min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault text-TextFillColorPrimary forced-colors:border-current', className)}
    >
      <Collapsible.Trigger
        aria-labelledby={titleId}
        aria-describedby={progressId}
        className="group flex min-h-14 w-full items-center gap-3 rounded-lg px-4 py-3 text-start hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
      >
        <span className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1">
          <span id={titleId} className="min-w-0 typography-body-strong wrap-anywhere">{title}</span>
          <Badge id={progressId} variant="tint" color={isComplete ? 'success' : 'informative'} size="xsmall">
            {progressText}
          </Badge>
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-TextFillColorSecondary group-data-panel-open:rotate-180 motion-safe:transition-transform motion-safe:duration-[167ms]" />
      </Collapsible.Trigger>

      <span role="status" className="sr-only">
        {title}. {progressText}.{activeStep && ` In progress: ${activeStep.title}.`}
      </span>

      <Collapsible.Panel className="h-(--collapsible-panel-height) overflow-clip data-starting-style:h-0 data-ending-style:h-0 motion-safe:transition-[height] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]">
        <div className="space-y-3 border-t border-DividerStrokeColorDefault px-4 py-4">
          {description && <p className="typography-body wrap-anywhere text-TextFillColorSecondary">{description}</p>}
          {steps.length > 0 && (
            <>
              <ProgressBar
                aria-label={`${title} progress`}
                aria-valuetext={progressText}
                max={steps.length}
                value={done}
              />
              <ol role="list" aria-label={`${title} steps`}>
                {steps.map(({ id, title, status }) => (
                  <li
                    key={id}
                    aria-current={status === 'running' ? 'step' : undefined}
                    className="relative flex min-w-0 items-start gap-3 py-2 not-last:before:absolute not-last:before:start-[11px] not-last:before:top-8 not-last:before:h-[calc(100%-24px)] not-last:before:w-px not-last:before:bg-DividerStrokeColorDefault"
                  >
                    <span aria-hidden="true" className={stepMarker({ status })}>
                      {status === 'done' && <CheckIcon className="size-4" />}
                      {status === 'running' && <span className="size-2 rounded-full bg-current forced-colors:bg-SystemColorHighlightColor" />}
                    </span>
                    <div className="grid min-h-6 min-w-0 flex-1 grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-2">
                      <span className={cn('min-w-0 wrap-anywhere', status === 'running' ? 'typography-body-strong' : 'typography-body')}>{title}</span>
                      <span className={cn('typography-caption', status === 'running' ? 'text-AccentTextFillColorPrimary' : 'text-TextFillColorSecondary')}>
                        {statusLabels[status]}
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
            </>
          )}
        </div>
      </Collapsible.Panel>
    </Collapsible.Root>
  )
}
