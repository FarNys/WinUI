import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Button } from '@/components/primitives/Button'
import { ProgressBar } from '@/components/primitives/ProgressBar'
import { Surface } from '@/components/primitives/Surface'

const wizardStyles = cva('grid min-w-0 rounded-lg border border-CardStrokeColorDefault', {
  variants: {
    variant: {
      sidebar: '@min-[36rem]:grid-cols-[12rem_minmax(0,1fr)]',
      horizontal: '',
      compact: 'mx-auto max-w-lg',
    },
  },
})

const stepStyles = cva('flex min-w-0 items-center gap-2 rounded-sm p-2 text-TextFillColorSecondary', {
  variants: {
    state: {
      current: 'bg-ControlFillColorSecondary typography-body-strong text-TextFillColorPrimary',
      completed: 'typography-body text-TextFillColorPrimary',
      upcoming: 'typography-body',
    },
  },
})

const stepMarkerStyles = cva('grid size-6 shrink-0 place-items-center rounded-full border typography-caption', {
  variants: {
    state: {
      current: 'border-AccentFillColorDefault bg-AccentFillColorDefault text-TextOnAccentFillColorPrimary forced-colors:forced-color-adjust-none forced-colors:border-SystemColorHighlightColor forced-colors:bg-SystemColorHighlightColor forced-colors:text-SystemColorHighlightTextColor',
      completed: 'border-AccentFillColorDefault text-AccentTextFillColorPrimary',
      upcoming: 'border-ControlStrongStrokeColorDefault',
    },
  },
})

export type SetupWizardStep = {
  label: string
  title: string
  description?: string
  content: ReactNode
}

export type SetupWizardProps = {
  steps: readonly [SetupWizardStep, ...SetupWizardStep[]]
  completion: { title: string; description: string }
  finishLabel?: string
  onFinish?: () => void
  onReset?: () => void
  className?: string
} & VariantProps<typeof wizardStyles>

export function SetupWizard({
  variant = 'horizontal', steps, completion, finishLabel = 'Finish', onFinish, onReset, className,
}: SetupWizardProps) {
  const [stepIndex, setStepIndex] = useState(0)
  const step = steps[stepIndex]
  const headingId = useId()
  const headingRef = useRef<HTMLHeadingElement>(null)
  const shouldFocusHeading = useRef(false)
  const reducedMotion = useReducedMotion()
  const progressText = step ? `Step ${stepIndex + 1} of ${steps.length}` : 'All steps complete'

  useLayoutEffect(() => {
    if (shouldFocusHeading.current) {
      headingRef.current?.focus()
      shouldFocusHeading.current = false
    }
  }, [stepIndex])

  function goToStep(index: number) {
    shouldFocusHeading.current = true
    setStepIndex(index)
  }

  function handleNext(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!step) return
    if (stepIndex === steps.length - 1) onFinish?.()
    goToStep(stepIndex + 1)
  }

  return (
    <div className="@container">
      <Surface material="mica" className={cn(wizardStyles({ variant }), className)}>
        <div className={cn(
          'min-w-0 border-b border-CardStrokeColorDefault bg-LayerFillColorDefault p-3 @min-[36rem]:p-4',
          variant === 'sidebar' ? 'rounded-t-lg @min-[36rem]:rounded-s-lg @min-[36rem]:rounded-e-none @min-[36rem]:border-e @min-[36rem]:border-b-0' : 'rounded-t-lg',
        )}>
          {variant === 'compact' ? (
            <div className="space-y-2">
              <p className="typography-caption text-TextFillColorSecondary">{progressText}</p>
              <ProgressBar aria-label="Setup progress" aria-valuetext={progressText} value={Math.min(stepIndex + 1, steps.length)} max={steps.length} />
            </div>
          ) : (
            <ol role="list" aria-label="Setup steps" className={cn('flex flex-wrap gap-1', variant === 'sidebar' && '@min-[36rem]:flex-col')}>
              {steps.map(({ label }, index) => {
                const state = index < stepIndex ? 'completed' : index === stepIndex ? 'current' : 'upcoming'
                return (
                  <li
                    key={label}
                    aria-current={state === 'current' ? 'step' : undefined}
                    className={cn(stepStyles({ state }), 'grow', variant === 'sidebar'
                      ? 'basis-28 @min-[36rem]:grow-0 @min-[36rem]:basis-auto'
                      : 'basis-20 flex-col text-center @min-[28rem]:flex-row @min-[28rem]:text-start')}
                  >
                    <span aria-hidden="true" className={stepMarkerStyles({ state })}>
                      {state === 'completed' ? <CheckIcon /> : index + 1}
                    </span>
                    <span className="wrap-anywhere">{label}{state === 'completed' && <span className="sr-only"> (completed)</span>}</span>
                  </li>
                )
              })}
            </ol>
          )}
        </div>

        <form aria-labelledby={headingId} onSubmit={handleNext} className="flex min-w-0 flex-col">
          <div className={cn('flex flex-1 items-start p-4 @min-[36rem]:p-6', variant !== 'compact' && '@min-[36rem]:min-h-64')}>
            <motion.div
              key={stepIndex}
              initial={stepIndex === 0 || reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.083, ease: 'linear' }}
              className="w-full min-w-0 max-w-xl space-y-4"
            >
              {!step && (
                <span className="grid size-10 place-items-center rounded-full border border-AccentFillColorDefault bg-ControlFillColorDefault text-AccentTextFillColorPrimary">
                  <CheckIcon className="size-5" />
                </span>
              )}
              <div className="space-y-1">
                <h3 id={headingId} ref={headingRef} tabIndex={-1} className="typography-subtitle wrap-anywhere outline-none">
                  {step ? step.title : completion.title}
                  {step && <span className="sr-only"> ({progressText})</span>}
                </h3>
                {(step?.description || !step) && (
                  <p className="typography-body text-TextFillColorSecondary">{step ? step.description : completion.description}</p>
                )}
              </div>
              {step?.content}
            </motion.div>
          </div>
          <div className="flex flex-wrap justify-end gap-2 border-t border-CardStrokeColorDefault px-4 py-3 @min-[36rem]:px-6">
            {step ? (
              <>
                {stepIndex > 0 && <Button className="min-w-20" onClick={() => goToStep(stepIndex - 1)}>Back</Button>}
                <Button type="submit" variant="accent" className="min-w-20">{stepIndex === steps.length - 1 ? finishLabel : 'Next'}</Button>
              </>
            ) : (
              <Button onClick={() => { onReset?.(); goToStep(0) }}>Start over</Button>
            )}
          </div>
        </form>
      </Surface>
    </div>
  )
}
