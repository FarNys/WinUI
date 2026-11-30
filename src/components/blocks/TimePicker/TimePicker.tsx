import type { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from 'cn'
import {
  createContext, useContext, useId, useLayoutEffect, useRef, useState,
  type ComponentPropsWithRef, type KeyboardEvent, type ReactNode, type RefObject,
} from 'react'
import { Popover, type PopoverContentProps } from '@/components/blocks/Popover'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { useInputFormReset } from '@/components/primitives/useInputFormReset'
import { ScrollView } from '@/components/primitives/ScrollView'

const hourCount = 24
const minuteCount = 60
const timePattern = /^(?:[01][0-9]|2[0-3]):[0-5][0-9]$/

type TimeParts = { hour: number; minute: number }

export type TimePickerRootProps = {
  children: ReactNode
  /** ID of the time picker button. */
  id?: string
  /** Time of day in 24-hour HH:mm format. Use null for an empty selection. */
  value?: string | null
  defaultValue?: string | null
  onValueChange?: (value: string) => void
  disabled?: boolean
  name?: string
  form?: string
}

type TimePickerState = {
  triggerId: string
  value: string
  disabled: boolean
  draft: TimeParts
  updateDraft: (part: keyof TimeParts, value: number) => void
  applyTime: (time: TimeParts) => void
}

const TimePickerContext = createContext<TimePickerState | null>(null)

function useTimePicker() {
  const context = useContext(TimePickerContext)
  if (!context) throw new Error('TimePicker parts must be placed inside TimePicker.Root')
  return context
}

export function TimePickerRoot({
  children, id, value, defaultValue = null, onValueChange, disabled = false, name, form,
}: TimePickerRootProps) {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const current = value === undefined ? uncontrolledValue : value
  const selected = current && timePattern.test(current) ? current : ''
  const [open, setOpen] = useState(false)
  const [draft, setDraft] = useState<TimeParts>({ hour: 0, minute: 0 })
  const actionsRef = useRef<BasePopover.Root.Actions>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  if (disabled && open) setOpen(false)

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue)
    if (open) actionsRef.current?.close()
  })

  function handleOpenChange(next: boolean) {
    if (next) setDraft({ hour: Number(selected.slice(0, 2)), minute: Number(selected.slice(3)) })
    setOpen(next)
  }

  function updateDraft(part: keyof TimeParts, value: number) {
    setDraft(current => current[part] === value ? current : { ...current, [part]: value })
  }

  function applyTime({ hour, minute }: TimeParts) {
    const next = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`
    if (next !== selected) {
      if (value === undefined) setUncontrolledValue(next)
      onValueChange?.(next)
    }
    actionsRef.current?.close()
  }

  return (
    <TimePickerContext.Provider value={{ triggerId, value: selected, disabled, draft, updateDraft, applyTime }}>
      <Popover.Root open={open && !disabled} onOpenChange={handleOpenChange} triggerId={triggerId} actionsRef={actionsRef}>
        {children}
      </Popover.Root>
      <input ref={inputRef} type="hidden" name={name} form={form} value={selected} disabled={disabled} />
    </TimePickerContext.Provider>
  )
}

export type TimePickerLabelProps = Omit<ComponentPropsWithRef<'label'>, 'htmlFor'>

export function TimePickerLabel({ className, ...props }: TimePickerLabelProps) {
  const { triggerId } = useTimePicker()
  return <label {...props} htmlFor={triggerId} className={cn('mb-2 block typography-body', className)} />
}

export type TimePickerTriggerProps = Omit<ButtonProps,
  'id' | 'disabled' | 'children' | 'type' | 'variant' | 'icon' | 'startIcon' | 'endIcon' | 'name' | 'form' | 'value'
> & {
  placeholder?: string
}

export function TimePickerTrigger({
  className, placeholder = 'Select a time', 'aria-describedby': describedBy, ...props
}: TimePickerTriggerProps) {
  const { triggerId, disabled, value } = useTimePicker()
  const valueId = useId()

  return (
    <Popover.Trigger
      id={triggerId}
      disabled={disabled}
      render={
        <Button
          {...props}
          className={cn('w-full min-w-0 justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary', className)}
          endIcon={<ClockIcon />}
          data-placeholder={value ? undefined : ''}
          aria-describedby={value ? [describedBy, valueId].filter(Boolean).join(' ') : describedBy}
        />
      }
    >
      <bdi id={valueId} className="min-w-0 truncate tabular-nums">{value || placeholder}</bdi>
    </Popover.Trigger>
  )
}

export type TimePickerContentProps = Pick<PopoverContentProps, 'align' | 'side' | 'sideOffset' | 'container' | 'className'> & {
  title?: string
}

const optionStyles = [
  'relative grid h-8 snap-center cursor-default place-items-center rounded-sm typography-body tabular-nums text-TextFillColorSecondary select-none',
  'hover:bg-SubtleFillColorSecondary aria-selected:bg-SubtleFillColorSecondary aria-selected:font-semibold aria-selected:text-TextFillColorPrimary',
  'before:absolute before:start-1 before:h-4 before:w-0.5 before:rounded-full aria-selected:before:bg-AccentFillColorDefault',
  'forced-colors:aria-selected:before:bg-SystemColorHighlightColor forced-colors:aria-selected:before:[forced-color-adjust:none]',
].join(' ')

function optionHeight(viewport: HTMLDivElement) {
  return viewport.querySelector<HTMLElement>('[role="option"]')?.offsetHeight ?? 0
}

function readTimeColumn(viewport: HTMLDivElement | null, count: number) {
  if (!viewport) return null
  const height = optionHeight(viewport)
  return height ? Math.max(0, Math.min(count - 1, Math.round(viewport.scrollTop / height))) : null
}

function TimeColumn({ label, count, value, onValueChange, onApply, viewportRef }: {
  label: string
  count: number
  value: number
  onValueChange: (value: number) => void
  onApply: () => void
  viewportRef: RefObject<HTMLDivElement | null>
}) {
  const id = useId()

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    // Keep a scrolling wheel moving while its nearest row becomes selected.
    if (viewport && readTimeColumn(viewport, count) !== value) {
      viewport.scrollTop = value * optionHeight(viewport)
    }
  }, [count, value, viewportRef])

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const current = readTimeColumn(viewportRef.current, count) ?? value
    let next: number
    switch (event.key) {
      case 'ArrowUp': next = current - 1; break
      case 'ArrowDown': next = current + 1; break
      case 'PageUp': next = current - 5; break
      case 'PageDown': next = current + 5; break
      case 'Home': next = 0; break
      case 'End': next = count - 1; break
      case ' ':
        event.preventDefault()
        return
      case 'Enter':
        event.preventDefault()
        onApply()
        return
      default: return
    }
    event.preventDefault()
    onValueChange(Math.max(0, Math.min(count - 1, next)))
  }

  return (
    <div className="min-w-0">
      <span id={id} className="block px-2 py-2 text-center typography-caption text-TextFillColorSecondary">{label}</span>
      <ScrollView
        ref={viewportRef}
        role="listbox"
        aria-labelledby={id}
        aria-activedescendant={`${id}-${value}`}
        orientation="vertical"
        tabIndex={0}
        className="h-(--time-picker-wheel-height)"
        viewportClassName="snap-y snap-mandatory overscroll-contain rounded-sm"
        contentClassName="px-1 py-[calc((var(--time-picker-wheel-height)_-_2rem)/2)]"
        onKeyDown={handleKeyDown}
        onScroll={(event) => {
          const next = readTimeColumn(event.currentTarget, count)
          if (next !== null && next !== value) onValueChange(next)
        }}
      >
        {Array.from({ length: count }, (_, option) => (
          <div
            key={option}
            id={`${id}-${option}`}
            role="option"
            aria-selected={value === option}
            className={optionStyles}
            onClick={() => {
              viewportRef.current?.focus({ preventScroll: true })
              onValueChange(option)
            }}
          >
            {String(option).padStart(2, '0')}
          </div>
        ))}
      </ScrollView>
    </div>
  )
}

export function TimePickerContent({ className, title = 'Choose a time', ...props }: TimePickerContentProps) {
  const { draft, updateDraft, applyTime } = useTimePicker()
  const hoursRef = useRef<HTMLDivElement>(null)
  const minutesRef = useRef<HTMLDivElement>(null)

  function confirm() {
    applyTime({
      hour: readTimeColumn(hoursRef.current, hourCount) ?? draft.hour,
      minute: readTimeColumn(minutesRef.current, minuteCount) ?? draft.minute,
    })
  }

  return (
    <Popover.Content {...props} className={cn('w-52', className)} contentClassName="p-0" initialFocus={hoursRef}>
      <Popover.Title className="sr-only">{title}</Popover.Title>
      <div
        className="grid grid-cols-2 divide-x divide-DividerStrokeColorDefault px-1 pb-1 [--time-picker-wheel-height:clamp(2rem,calc(var(--available-height,16rem)_-_5.5rem),10rem)]"
        dir="ltr"
      >
        <TimeColumn label="Hours" count={hourCount} value={draft.hour} onValueChange={(hour) => updateDraft('hour', hour)} onApply={confirm} viewportRef={hoursRef} />
        <TimeColumn label="Minutes" count={minuteCount} value={draft.minute} onValueChange={(minute) => updateDraft('minute', minute)} onApply={confirm} viewportRef={minutesRef} />
      </div>
      <div className="grid grid-cols-2 justify-items-center gap-2 border-t border-DividerStrokeColorDefault p-2">
        <Popover.Close render={<Button size="small" className="w-full max-w-20" />}>Cancel</Popover.Close>
        <Button size="small" variant="accent" className="w-full max-w-20" onClick={confirm}>Apply</Button>
      </div>
    </Popover.Content>
  )
}
