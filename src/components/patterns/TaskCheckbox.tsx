import { cn } from 'cn'
import { useId } from 'react'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { StarIcon } from '@/components/icons/StarIcon'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'

export type TaskCheckboxProps = {
  title: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  dueDate?: { label: string; overdue?: boolean }
  priority?: { important: boolean; onImportantChange: (important: boolean) => void }
}

export function TaskCheckbox({ title, checked, onCheckedChange, dueDate, priority }: TaskCheckboxProps) {
  const titleId = useId()
  const dueDateId = useId()
  const overdue = dueDate?.overdue && !checked

  return (
    <div className="flex min-w-0 items-center gap-1 rounded-md border border-ControlStrokeColorDefault bg-ControlFillColorDefault forced-colors:border-SystemColorButtonTextColor">
      <Checkbox
        aria-labelledby={titleId}
        aria-describedby={dueDate ? dueDateId : undefined}
        checked={checked}
        onCheckedChange={(next) => onCheckedChange(next === true)}
        size="large"
        className={cn(
          'min-w-0 flex-1 gap-3 rounded-md px-3 py-2 -outline-offset-2!',
          'motion-safe:transition-colors motion-safe:duration-[83ms] motion-safe:ease-linear hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary',
          '[&>[data-check-state]]:rounded-full',
        )}
      >
        <span
          id={titleId}
          className={cn(
            'block motion-safe:transition-colors motion-safe:duration-[83ms] motion-safe:ease-linear',
            checked && 'text-TextFillColorSecondary line-through',
          )}
        >
          {title}
        </span>
        {dueDate && (
          <span
            id={dueDateId}
            className={cn(
              'mt-1 flex items-start gap-1 typography-caption',
              overdue ? 'text-SystemFillColorCritical' : 'text-TextFillColorSecondary',
            )}
          >
            <CalendarIcon className="size-4 shrink-0" />
            <span>{overdue ? 'Overdue · ' : ''}{dueDate.label}</span>
          </span>
        )}
      </Checkbox>
      {priority && (
        <Button
          aria-label={`Mark ${title} as important`}
          aria-pressed={priority.important}
          variant="subtle"
          size="large"
          icon={<StarIcon filled={priority.important} />}
          className="me-1 not-forced-colors:aria-pressed:[--button-text:var(--color-AccentTextFillColorPrimary)]"
          onClick={() => priority.onImportantChange(!priority.important)}
        />
      )}
    </div>
  )
}
