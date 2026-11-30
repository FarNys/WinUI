import type { Popover as BasePopover } from '@base-ui/react/popover'
import { cn } from 'cn'
import { createContext, useContext, useId, useMemo, useRef, useState, type ComponentPropsWithRef, type ReactNode } from 'react'
import { Calendar, type CalendarProps } from '@/components/blocks/Calendar'
import { Popover, type PopoverContentProps } from '@/components/blocks/Popover'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { useInputFormReset } from '@/components/primitives/useInputFormReset'

type CalendarOptions = Pick<CalendarProps, 'minDate' | 'maxDate' | 'isDateDisabled' | 'weekStartsOn' | 'defaultMonth' | 'locale' | 'dir'>

export type DatePickerRootProps = CalendarOptions & {
  children: ReactNode
  /** ID of the date picker button. */
  id?: string
  value?: Date | null
  defaultValue?: Date | null
  onValueChange?: (date: Date) => void
  disabled?: boolean
  /** Form field name. The selected date is submitted as YYYY-MM-DD. */
  name?: string
  form?: string
}

type DatePickerState = {
  triggerId: string
  value: Date | null
  disabled: boolean
  calendarOptions: CalendarOptions
  selectDate: (date: Date) => void
}

const DatePickerContext = createContext<DatePickerState | null>(null)

function useDatePicker() {
  const context = useContext(DatePickerContext)
  if (!context) throw new Error('DatePicker parts must be placed inside DatePicker.Root')
  return context
}

function serializeDate(date: Date) {
  const year = String(date.getFullYear()).padStart(4, '0')
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function DatePickerRoot({
  children, id, value, defaultValue = null, onValueChange, disabled = false, name, form,
  locale = 'en-US', ...calendarOptions
}: DatePickerRootProps) {
  const generatedId = useId()
  const triggerId = id ?? generatedId
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const selected = value === undefined ? uncontrolledValue : value
  const [open, setOpen] = useState(false)
  const actionsRef = useRef<BasePopover.Root.Actions>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const formValue = selected ? serializeDate(selected) : ''

  if (disabled && open) setOpen(false)

  useInputFormReset(inputRef, form, () => {
    if (value === undefined) setUncontrolledValue(defaultValue)
    if (open) actionsRef.current?.close()
  })

  function selectDate(date: Date) {
    if (serializeDate(date) !== formValue) {
      if (value === undefined) setUncontrolledValue(date)
      onValueChange?.(new Date(date))
    }
    actionsRef.current?.close()
  }

  return (
    <DatePickerContext.Provider value={{ triggerId, value: selected, disabled, calendarOptions: { ...calendarOptions, locale }, selectDate }}>
      <Popover.Root open={open && !disabled} onOpenChange={setOpen} triggerId={triggerId} actionsRef={actionsRef}>
        {children}
      </Popover.Root>
      <input ref={inputRef} type="hidden" name={name} form={form} value={formValue} disabled={disabled} />
    </DatePickerContext.Provider>
  )
}

export type DatePickerLabelProps = Omit<ComponentPropsWithRef<'label'>, 'htmlFor'>

export function DatePickerLabel({ className, ...props }: DatePickerLabelProps) {
  const { triggerId } = useDatePicker()
  return <label {...props} htmlFor={triggerId} className={cn('mb-2 block typography-body', className)} />
}

export type DatePickerTriggerProps = Omit<ButtonProps,
  'id' | 'disabled' | 'children' | 'type' | 'variant' | 'icon' | 'startIcon' | 'endIcon' | 'name' | 'form' | 'value'
> & {
  placeholder?: string
}

export function DatePickerTrigger({
  className, placeholder = 'Select a date', 'aria-describedby': describedBy, ...props
}: DatePickerTriggerProps) {
  const { triggerId, disabled, value, calendarOptions: { locale, dir } } = useDatePicker()
  const valueId = useId()
  const formatter = useMemo(() => new Intl.DateTimeFormat(locale, {
    calendar: 'gregory', year: 'numeric', month: 'numeric', day: 'numeric',
  }), [locale])

  return (
    <Popover.Trigger
      id={triggerId}
      disabled={disabled}
      render={
        <Button
          dir={dir}
          {...props}
          className={cn('w-full min-w-0 justify-between text-start enabled:data-placeholder:text-TextFillColorSecondary', className)}
          endIcon={<CalendarIcon />}
          data-placeholder={value ? undefined : ''}
          aria-describedby={value ? [describedBy, valueId].filter(Boolean).join(' ') : describedBy}
        />
      }
    >
      <span id={valueId} className="min-w-0 truncate">{value ? formatter.format(value) : placeholder}</span>
    </Popover.Trigger>
  )
}

export type DatePickerContentProps = Pick<PopoverContentProps, 'align' | 'side' | 'sideOffset' | 'container' | 'className'> & {
  title?: string
}

export function DatePickerContent({ className, title = 'Choose a date', ...props }: DatePickerContentProps) {
  const { value, disabled, calendarOptions, selectDate } = useDatePicker()
  const calendarRef = useRef<HTMLDivElement>(null)

  return (
    <Popover.Content
      {...props}
      dir={calendarOptions.dir}
      className={cn('w-72', className)}
      contentClassName="p-0"
      initialFocus={() => calendarRef.current?.querySelector<HTMLButtonElement>('[role="grid"]:not([inert]) button[tabindex="0"]') ?? true}
    >
      <Popover.Title className="sr-only">{title}</Popover.Title>
      <Calendar
        {...calendarOptions}
        ref={calendarRef}
        compact
        defaultMonth={value ?? calendarOptions.defaultMonth}
        disabled={disabled}
        className="max-w-none rounded-none border-0 bg-transparent shadow-none"
        value={value}
        onDateSelect={selectDate}
      />
    </Popover.Content>
  )
}
