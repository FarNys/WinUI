import { cn } from 'cn'
import { createContext, useContext, useMemo, useRef, type ReactNode } from 'react'
import { Calendar, type CalendarProps } from '@/components/blocks/Calendar'
import { Popover, type PopoverContentProps } from '@/components/blocks/Popover'
import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { PickerLabel, PickerTrigger, type PickerLabelProps, type PickerTriggerProps } from '@/components/blocks/PickerField'
import { usePickerField } from '@/components/blocks/usePickerField'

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
  const { triggerId, selected, setSelected, open, setOpen, actionsRef, inputRef, close } = usePickerField({ id, value, defaultValue, disabled, form })
  const formValue = selected ? serializeDate(selected) : ''

  function selectDate(date: Date) {
    if (serializeDate(date) !== formValue) {
      setSelected(date)
      onValueChange?.(new Date(date))
    }
    close()
  }

  return (
    <DatePickerContext.Provider value={{ triggerId, value: selected, disabled, calendarOptions: { ...calendarOptions, locale }, selectDate }}>
      <Popover.Root open={open} onOpenChange={setOpen} triggerId={triggerId} actionsRef={actionsRef}>
        {children}
      </Popover.Root>
      <input ref={inputRef} type="hidden" name={name} form={form} value={formValue} disabled={disabled} />
    </DatePickerContext.Provider>
  )
}

export type DatePickerLabelProps = PickerLabelProps

export function DatePickerLabel(props: DatePickerLabelProps) {
  const { triggerId } = useDatePicker()
  return <PickerLabel {...props} triggerId={triggerId} />
}

export type DatePickerTriggerProps = PickerTriggerProps

export function DatePickerTrigger({ placeholder = 'Select a date', ...props }: DatePickerTriggerProps) {
  const { triggerId, disabled, value, calendarOptions: { locale, dir } } = useDatePicker()
  const formatter = useMemo(() => new Intl.DateTimeFormat(locale, {
    calendar: 'gregory', year: 'numeric', month: 'numeric', day: 'numeric',
  }), [locale])

  return (
    <PickerTrigger
      dir={dir}
      {...props}
      triggerId={triggerId}
      disabled={disabled}
      value={value ? formatter.format(value) : ''}
      placeholder={placeholder}
      endIcon={<CalendarIcon />}
    />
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
