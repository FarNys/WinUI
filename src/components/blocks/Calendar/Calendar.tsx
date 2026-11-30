import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { AnimatePresence, motion, useIsPresent, useReducedMotion, type Transition, type Variants } from 'motion/react'
import { useId, useLayoutEffect, useMemo, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent, type ReactNode } from 'react'
import {
  calendarDate, cellStart, clampDate, getCalendarRows, moveCell, movePeriod, periodStart, toCalendarDate,
  type CalendarView, type Weekday,
} from './calendarDates'

const calendarStyles = cva(
  'w-full rounded-lg border border-SurfaceStrokeColorFlyout bg-SolidBackgroundFillColorQuinary text-TextFillColorPrimary shadow-sm forced-colors:border-SystemColorWindowTextColor',
  { variants: { compact: { true: 'max-w-72', false: 'max-w-94' } } },
)

const calendarLayouts = {
  standard: {
    header: 'gap-1 px-2 py-2',
    headerButton: 'h-11',
    title: 'min-h-11 px-3 typography-body-large-strong',
    arrowWidth: 'w-10 sm:w-12',
    viewport: 'h-94',
    weekdays: 'h-14 typography-body-strong',
    dayRow: 'h-13',
    periodRow: 'h-23',
    cell: 'p-0.5',
    groupLabel: 'typography-caption',
    monthLabel: '-translate-y-6',
    today: 'bottom-1 size-1',
  },
  compact: {
    header: 'gap-0.5 px-1 py-1',
    headerButton: 'h-control-medium',
    title: 'min-h-control-medium px-2 typography-body-strong',
    arrowWidth: 'w-8',
    viewport: 'h-63',
    weekdays: 'h-8 text-xs/4 font-semibold',
    dayRow: 'h-9',
    periodRow: 'h-15',
    cell: 'p-px',
    groupLabel: 'text-[10px]/3',
    monthLabel: '-translate-y-5',
    today: 'bottom-0.5 size-0.75',
  },
}

const focusStyles = 'focus-visible:z-10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter forced-colors:focus-visible:outline-SystemColorWindowTextColor'
const interactionStyles = 'enabled:not-aria-disabled:hover:bg-SubtleFillColorSecondary enabled:not-aria-disabled:active:bg-SubtleFillColorTertiary disabled:text-TextFillColorDisabled aria-disabled:text-TextFillColorDisabled forced-colors:disabled:text-SystemColorGrayTextColor forced-colors:aria-disabled:text-SystemColorGrayTextColor'
const headerButtonStyles = cn('relative min-w-0 rounded-sm', focusStyles, interactionStyles)
const cellStyles = cva(
  ['relative grid h-full w-full min-w-0 place-items-center border', focusStyles, interactionStyles],
  {
    variants: {
      compact: { true: 'typography-body', false: 'text-sm/5 sm:text-lg/6' },
      view: {
        days: 'rounded-full',
        months: 'rounded-md',
        years: 'rounded-md',
      },
      outside: { true: 'text-TextFillColorSecondary' },
      selected: {
        true: 'border-AccentFillColorDefault font-semibold text-AccentTextFillColorPrimary disabled:border-AccentFillColorDisabled aria-disabled:border-AccentFillColorDisabled forced-colors:border-SystemColorHighlightColor forced-colors:disabled:border-SystemColorGrayTextColor forced-colors:aria-disabled:border-SystemColorGrayTextColor',
        false: 'border-transparent forced-colors:border-SystemColorWindowColor',
      },
    },
  },
)

export type CalendarProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'defaultValue' | 'onChange'> & {
  /** Selected local date. Pass null to clear a controlled selection. */
  value?: Date | null
  defaultValue?: Date
  onValueChange?: (date: Date) => void
  /** Called when a day is activated, including the currently selected day. */
  onDateSelect?: (date: Date) => void
  /** Initial visible period. Defaults to the selected date, then today. */
  defaultMonth?: Date
  defaultView?: CalendarView
  minDate?: Date
  maxDate?: Date
  /** Makes an individual day unavailable while keeping it visible in the grid. */
  isDateDisabled?: (date: Date) => boolean
  disabled?: boolean
  /** Uses a smaller panel and tighter spacing in all calendar views. */
  compact?: boolean
  /** Language for labels and accessible names. Dates use the Gregorian calendar. */
  locale?: string
  weekStartsOn?: Weekday
}

const periodNames = { days: 'month', months: 'year', years: 'decade' } as const
const weekdayReference = calendarDate(2023, 0, 1)

type CalendarTransition = 'none' | 'previous' | 'next' | 'scale'
const slideOffset = { none: 0, previous: -24, next: 24, scale: 0 }
const zoomScale = 0.9
const slideTiming = { type: 'tween', duration: 0.25, ease: [0, 0, 0, 1] } satisfies Transition
const gridTiming = {
  none: { duration: 0 },
  previous: slideTiming,
  next: slideTiming,
  scale: { type: 'tween', duration: 0.25, ease: [0.55, 0.55, 0, 1] },
} satisfies Record<CalendarTransition, Transition>

const gridVariants: Variants = {
  enter: (change: CalendarTransition) => ({
    y: slideOffset[change],
    scale: change === 'scale' ? zoomScale : 1,
    opacity: 0,
  }),
  visible: (change: CalendarTransition) => ({
    y: 0,
    scale: 1,
    opacity: 1,
    transition: gridTiming[change],
  }),
  exit: (change: CalendarTransition) => ({
    y: -slideOffset[change],
    scale: change === 'scale' ? zoomScale : 1,
    opacity: 0,
    transition: gridTiming[change],
  }),
}

function CalendarGrid({ labelledBy, disabled, change, children }: {
  labelledBy: string
  disabled: boolean
  change: CalendarTransition
  children: ReactNode
}) {
  const isPresent = useIsPresent()

  return (
    <motion.div
      role="grid"
      aria-labelledby={labelledBy}
      aria-disabled={disabled || undefined}
      aria-hidden={!isPresent || undefined}
      inert={!isPresent}
      className={cn('absolute inset-0 px-0.5', isPresent && 'z-10')}
      custom={change}
      variants={gridVariants}
      initial={change === 'none' ? false : 'enter'}
      animate="visible"
      exit="exit"
    >
      {children}
    </motion.div>
  )
}

export function Calendar({
  value, defaultValue, onValueChange, onDateSelect, defaultMonth, defaultView = 'days',
  minDate, maxDate, isDateDisabled, disabled = false, compact = false, locale = 'en-US', weekStartsOn = 0,
  className, role, 'aria-label': label, 'aria-labelledby': labelledBy, ...props
}: CalendarProps) {
  const layout = compact ? calendarLayouts.compact : calendarLayouts.standard
  const headingId = useId()
  const gridViewport = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const shouldFocusCell = useRef(false)
  const [today] = useState(() => toCalendarDate(new Date()))
  const min = minDate ? toCalendarDate(minDate) : calendarDate(1)
  const max = maxDate ? toCalendarDate(maxDate) : calendarDate(9999, 11, 31)
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue)
  const selected = value === undefined ? uncontrolledValue : value
  const [view, setView] = useState(defaultView)
  const [transition, setTransition] = useState<CalendarTransition>('none')
  const [cursor, setCursor] = useState(() => toCalendarDate(defaultMonth ?? selected ?? today))
  const activeDate = clampDate(cursor, min, max)
  const change = reducedMotion || activeDate !== cursor ? 'none' : transition
  const activeCell = cellStart(view, activeDate).getTime()
  const selectedDay = selected ? toCalendarDate(selected).getTime() : null
  const start = periodStart(view, activeDate)
  const previous = movePeriod(view, start, -1) >= periodStart(view, min)
  const next = movePeriod(view, start, 1) <= periodStart(view, max)
  const firstCell = cellStart(view, min)
  const lastCell = cellStart(view, max)
  const rows = getCalendarRows(view, activeDate, min, weekStartsOn)
  const { fullDate, longMonth, shortMonth, yearLabel, dayLabel, formatWeekday, formatShortWeekday } = useMemo(() => {
    const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, { ...options, calendar: 'gregory' }).format
    return {
      fullDate: format({ dateStyle: 'full' }),
      longMonth: format({ month: 'long', year: 'numeric' }),
      shortMonth: format({ month: 'short' }),
      yearLabel: format({ year: 'numeric' }),
      dayLabel: format({ day: 'numeric' }),
      formatWeekday: format({ weekday: 'long' }),
      formatShortWeekday: format({ weekday: 'short' }),
    }
  }, [locale])
  const decadeFirst = yearLabel(clampDate(start, min, max))
  const decadeLast = yearLabel(clampDate(calendarDate(start.getFullYear() + 9, 11, 31), min, max))
  const heading = {
    days: longMonth(activeDate),
    months: yearLabel(activeDate),
    years: decadeFirst === decadeLast ? decadeFirst : `${decadeFirst} – ${decadeLast}`,
  }[view]

  useLayoutEffect(() => {
    if (shouldFocusCell.current) {
      shouldFocusCell.current = false
      gridViewport.current?.querySelector<HTMLButtonElement>(`[role="grid"]:not([inert]) [data-calendar-cell="${activeCell}"]`)?.focus()
    }
  })

  function focusDate(date: Date, nextView = view) {
    shouldFocusCell.current = true
    setTransition(nextView === view ? 'none' : 'scale')
    setView(nextView)
    setCursor(clampDate(date, min, max))
  }

  function navigatePeriod(step: -1 | 1) {
    setTransition(step < 0 ? 'previous' : 'next')
    setCursor(clampDate(movePeriod(view, activeDate, step), min, max))
  }

  function handleCellKeyDown(event: KeyboardEvent<HTMLButtonElement>, date: Date, row: number) {
    if (event.altKey || event.metaKey || (event.ctrlKey && event.key !== 'Home' && event.key !== 'End')) return
    const columns = view === 'days' ? 7 : 4
    const direction = getComputedStyle(event.currentTarget).direction === 'rtl' ? -1 : 1
    const boundary = (end: boolean) => {
      const visibleCells = (event.ctrlKey ? rows.flat() : rows[row])
        .filter((cell): cell is Date => cell !== null && cell >= firstCell && cell <= lastCell)
      return end ? visibleCells.at(-1) : visibleCells[0]
    }
    let target: Date | undefined
    switch (event.key) {
      case 'ArrowLeft': target = moveCell(view, date, -direction); break
      case 'ArrowRight': target = moveCell(view, date, direction); break
      case 'ArrowUp': target = moveCell(view, date, -columns); break
      case 'ArrowDown': target = moveCell(view, date, columns); break
      case 'Home': target = boundary(false); break
      case 'End': target = boundary(true); break
      case 'PageUp': target = movePeriod(view, date, event.shiftKey && view === 'days' ? -12 : -1); break
      case 'PageDown': target = movePeriod(view, date, event.shiftKey && view === 'days' ? 12 : 1); break
      default: return
    }
    event.preventDefault()
    if (target) focusDate(target)
  }

  function selectCell(date: Date) {
    if (view !== 'days') {
      focusDate(date.getTime() === activeCell ? activeDate : date, view === 'years' ? 'months' : 'days')
      return
    }

    focusDate(date)
    if (date.getTime() !== selectedDay) {
      if (value === undefined) setUncontrolledValue(date)
      onValueChange?.(new Date(date))
    }
    onDateSelect?.(new Date(date))
  }

  function renderCell(date: Date | null, row: number, column: number) {
    if (!date || date < firstCell || date > lastCell) return <div key={`empty-${column}`} role="gridcell" />

    const key = date.getTime()
    const isDay = view === 'days'
    const unavailable = isDay && isDateDisabled?.(new Date(date))
    const isSelected = isDay && key === selectedDay
    const isToday = isDay && key === today.getTime()
    const outside = periodStart(view, date).getTime() !== start.getTime()
    const groupLabel = isDay && date.getDate() === 1 ? shortMonth(date)
      : view === 'months' && date.getMonth() === 0 && outside ? yearLabel(date) : null
    const label = isDay ? dayLabel(date) : view === 'months' ? shortMonth(date) : yearLabel(date)
    const accessibleName = isDay ? fullDate(date) : view === 'months' ? longMonth(date) : label

    return (
      <div key={key} role="gridcell" aria-selected={isDay ? isSelected : undefined} className={cn('min-w-0', layout.cell)}>
        <button
          type="button"
          data-calendar-cell={key}
          aria-label={accessibleName}
          aria-current={isToday ? 'date' : undefined}
          aria-disabled={unavailable || undefined}
          disabled={disabled}
          tabIndex={key === activeCell && !disabled ? 0 : -1}
          className={cellStyles({ compact, view, selected: isSelected, outside })}
          onKeyDown={(event) => handleCellKeyDown(event, date, row)}
          onClick={() => { if (!unavailable) selectCell(date) }}
        >
          {groupLabel && (
            <span
              className={cn('absolute inset-x-0 truncate px-0.5 text-center', layout.groupLabel, isDay ? 'top-0' : ['top-1/2', layout.monthLabel])}
              aria-hidden="true"
            >
              {groupLabel}
            </span>
          )}
          <span>{label}</span>
          {isToday && <span className={cn('absolute rounded-full bg-AccentFillColorDefault forced-colors:bg-SystemColorHighlightColor forced-colors:[forced-color-adjust:none]', layout.today)} />}
        </button>
      </div>
    )
  }

  return (
    <div
      {...props}
      role={role ?? (label || labelledBy ? 'group' : undefined)}
      aria-label={label}
      aria-labelledby={labelledBy}
      className={cn(calendarStyles({ compact }), className)}
    >
      <div className={cn('flex items-center border-b border-DividerStrokeColorDefault', layout.header)}>
        {view === 'years' ? (
          <span id={headingId} className={cn('flex flex-1 items-center text-TextFillColorSecondary', layout.title)}>{heading}</span>
        ) : (
          <button
            type="button"
            className={cn(headerButtonStyles, 'flex-1 truncate text-start', layout.headerButton, layout.title)}
            aria-label={`Choose a ${view === 'days' ? 'month' : 'year'}, ${heading}`}
            disabled={disabled}
            onClick={() => focusDate(activeDate, view === 'days' ? 'months' : 'years')}
          >
            <span id={headingId}>{heading}</span>
          </button>
        )}
        {([
          { step: -1, available: previous, label: 'Previous', caret: '[clip-path:polygon(50%_0,100%_100%,0_100%)]' },
          { step: 1, available: next, label: 'Next', caret: '[clip-path:polygon(0_0,100%_0,50%_100%)]' },
        ] as const).map(({ step, available, label, caret }) => (
          <button
            key={step}
            type="button"
            className={cn(headerButtonStyles, 'grid shrink-0 place-items-center text-TextFillColorSecondary', layout.headerButton, layout.arrowWidth)}
            aria-label={`${label} ${periodNames[view]}`}
            aria-disabled={!available || undefined}
            tabIndex={available ? undefined : -1}
            disabled={disabled}
            onClick={() => { if (available) navigatePeriod(step) }}
          >
            <span className={cn('h-2 w-3 bg-current forced-colors:[forced-color-adjust:none]', caret)} aria-hidden="true" />
          </button>
        ))}
      </div>
      <span className="sr-only" role="status">{heading}</span>
      <div ref={gridViewport} className={cn('relative isolate overflow-clip', layout.viewport)}>
        <AnimatePresence initial={false} custom={change}>
          <CalendarGrid key={`${view}-${start.getTime()}`} labelledBy={headingId} disabled={disabled} change={change}>
            {view === 'days' && (
              <div role="row" className={cn('grid grid-cols-7 items-center text-center', layout.weekdays)}>
                {Array.from({ length: 7 }, (_, index) => {
                  const date = moveCell('days', weekdayReference, weekStartsOn + index)
                  const label = formatWeekday(date)
                  return (
                    <span key={index} role="columnheader" aria-label={label} className="truncate">
                      {locale === 'en-US' ? label.slice(0, 2) : formatShortWeekday(date)}
                    </span>
                  )
                })}
              </div>
            )}
            {rows.map((row, index) => (
              <div key={index} role="row" className={cn('grid', view === 'days' ? ['grid-cols-7', layout.dayRow] : ['grid-cols-4', layout.periodRow])}>
                {row.map((date, column) => renderCell(date, index, column))}
              </div>
            ))}
          </CalendarGrid>
        </AnimatePresence>
      </div>
    </div>
  )
}
