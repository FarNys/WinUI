import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, useState, type ComponentType, type ReactNode } from 'react'
import { Card } from '@/components/blocks/Card'
import { Popover } from '@/components/blocks/Popover'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'
import { ProgressBar } from '@/components/primitives/ProgressBar'

const fade = { type: 'tween', duration: 0.083, ease: 'linear' } as const

type OnboardingFeature = {
  title: string
  description: string
  icon?: ComponentType
}

type OnboardingWelcomeProps = {
  title: string
  description: string
  icon?: ReactNode
  features: readonly OnboardingFeature[]
  actions: ReactNode
}

export function OnboardingWelcome({ title, description, icon, features, actions }: OnboardingWelcomeProps) {
  const headingId = useId()
  const reducedMotion = useReducedMotion()

  return (
    <Card role="group" aria-labelledby={headingId} className="@container">
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={fade}
        className="grid items-center gap-6 rounded-[inherit] bg-linear-to-br from-AccentFillColorDefault/10 to-transparent p-4 @2xl:grid-cols-[1.2fr_1fr] @2xl:p-6"
      >
        <div className="min-w-0 space-y-3 wrap-anywhere">
          {icon && (
            <span aria-hidden="true" className="grid size-12 place-items-center rounded-lg bg-AccentFillColorDefault text-TextOnAccentFillColorPrimary [&>svg]:size-6">
              {icon}
            </span>
          )}
          <div>
            <h3 id={headingId} className="typography-title">{title}</h3>
            <p className="mt-1 max-w-md typography-body text-TextFillColorSecondary">{description}</p>
          </div>
          <div className="flex flex-wrap gap-2">{actions}</div>
        </div>
        <ul className="min-w-0 divide-y divide-DividerStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault px-3">
          {features.map(({ title, description, icon: Icon }) => (
            <li key={title} className="flex min-w-0 items-start gap-3 py-3 wrap-anywhere">
              {Icon && (
                <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-sm bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary [&>svg]:size-4">
                  <Icon />
                </span>
              )}
              <div className="min-w-0">
                <p className="typography-body-strong">{title}</p>
                <p className="typography-caption text-TextFillColorSecondary">{description}</p>
              </div>
            </li>
          ))}
        </ul>
      </motion.div>
    </Card>
  )
}

export type OnboardingTourStep = OnboardingFeature & { command: string }

type OnboardingTourProps = {
  title: string
  steps: readonly [OnboardingTourStep, ...OnboardingTourStep[]]
  children?: ReactNode
}

export function OnboardingTour({ title, steps, children }: OnboardingTourProps) {
  const id = useId()
  const launch = useRef<HTMLButtonElement>(null)
  const next = useRef<HTMLButtonElement>(null)
  const reducedMotion = useReducedMotion()
  const [tour, setTour] = useState({ index: 0, open: false, launched: false })
  const step = steps[tour.index] ?? steps[0]
  const last = tour.index === steps.length - 1
  const triggerId = (index: number) => `${id}-step-${index}`

  return (
    <Card role="group" aria-labelledby={id}>
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <h3 id={id} className="min-w-0 typography-subtitle wrap-anywhere">{title}</h3>
        <Button ref={launch} size="small" onClick={() => setTour({ index: 0, open: true, launched: true })}>
          Start tour
        </Button>
      </div>
      <Popover.Root
        open={tour.open}
        triggerId={triggerId(tour.index)}
        onOpenChange={(open, { trigger }) => {
          if (!open) {
            setTour((current) => ({ ...current, open: false }))
            return
          }

          const index = steps.findIndex((_, index) => triggerId(index) === trigger?.id)
          if (index >= 0) setTour({ index, open: true, launched: false })
        }}
      >
        <div className="flex flex-wrap gap-2 border-y border-DividerStrokeColorDefault bg-SubtleFillColorSecondary px-4 py-2">
          {steps.map(({ command, icon: Icon }, index) => (
            <Popover.Trigger
              key={command}
              id={triggerId(index)}
              render={<Button size="small" variant="subtle" startIcon={Icon && <Icon />} className="data-popup-open:border-AccentFillColorDefault" />}
            >
              {command}
            </Popover.Trigger>
          ))}
        </div>
        <Popover.Content sideOffset={8} initialFocus={next} finalFocus={tour.launched ? launch : undefined}>
          <div aria-live="polite" aria-atomic="true">
            <motion.div
              key={tour.index}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={fade}
            >
              <p className="mb-1 typography-caption text-TextFillColorSecondary">Step {tour.index + 1} of {steps.length}</p>
              <Popover.Title>{step.title}</Popover.Title>
              <Popover.Description className="mt-1">{step.description}</Popover.Description>
            </motion.div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
            <Popover.Close render={<Button size="small" variant="subtle" />}>Close tour</Popover.Close>
            <div className="flex flex-wrap gap-2">
              <Button
                size="small"
                disabled={tour.index === 0}
                onClick={() => {
                  if (tour.index === 1) next.current?.focus()
                  setTour((current) => ({ ...current, index: current.index - 1 }))
                }}
              >
                Back
              </Button>
              <Button
                ref={next}
                size="small"
                variant="accent"
                onClick={() => setTour((current) => last
                  ? { ...current, open: false }
                  : { ...current, index: current.index + 1 })}
              >
                {last ? 'Finish' : 'Next'}
              </Button>
            </div>
          </div>
        </Popover.Content>
      </Popover.Root>
      {children}
    </Card>
  )
}

export type OnboardingTask = { id: string; title: string; description: string }

type OnboardingChecklistProps = {
  title: string
  tasks: readonly OnboardingTask[]
  completedIds: readonly string[]
  onTaskChange: (id: string, checked: boolean) => void
  onReset?: () => void
}

export function OnboardingChecklist({ title, tasks, completedIds, onTaskChange, onReset }: OnboardingChecklistProps) {
  const id = useId()
  const completed = tasks.filter(({ id }) => completedIds.includes(id)).length
  const done = tasks.length > 0 && completed === tasks.length
  const status = done ? 'All tasks complete' : `${completed} of ${tasks.length} complete`

  return (
    <Card role="group" aria-labelledby={id}>
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 id={id} className="min-w-0 typography-subtitle wrap-anywhere">{title}</h3>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <p role="status" className="flex items-center gap-1 typography-caption text-TextFillColorSecondary">
              {done && <CheckIcon className="size-4 text-AccentTextFillColorPrimary" />}
              {status}
            </p>
            {onReset && <Button size="small" variant="subtle" onClick={onReset}>Reset checklist</Button>}
          </div>
        </div>
        {tasks.length > 0 && <ProgressBar aria-label="Checklist progress" max={tasks.length} value={completed} />}
      </div>
      <ul className="divide-y divide-DividerStrokeColorDefault border-t border-DividerStrokeColorDefault">
        {tasks.map(({ id: taskId, title, description }, index) => {
          const descriptionId = `${id}-task-${index}`

          return (
            <li key={taskId} className="px-4 py-2">
              <Checkbox
                checked={completedIds.includes(taskId)}
                onCheckedChange={(checked) => onTaskChange(taskId, checked === true)}
                aria-describedby={descriptionId}
                className="w-full typography-body-strong"
              >
                {title}
              </Checkbox>
              <p id={descriptionId} className="ps-7 pb-1 typography-caption wrap-anywhere text-TextFillColorSecondary">{description}</p>
            </li>
          )
        })}
      </ul>
    </Card>
  )
}
