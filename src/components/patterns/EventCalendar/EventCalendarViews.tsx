import { cn } from 'cn'
import { getCalendarRows } from '@/components/blocks/Calendar/calendarDates'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { ScrollView } from '@/components/primitives/ScrollView'
import {
  categoryStyles, dateKey, eventTime, formatDay, formatWeekday,
  type CalendarEvent, type EventCategory,
} from './eventCalendarModel'

const focusStyle = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter forced-colors:focus-visible:outline-SystemColorHighlightColor'
const dayStyle = cn(focusStyle, 'inline-grid size-6 shrink-0 place-items-center rounded-full typography-caption tabular-nums hover:bg-SubtleFillColorSecondary aria-pressed:bg-AccentFillColorDefault aria-pressed:font-semibold aria-pressed:text-TextOnAccentFillColorPrimary forced-colors:aria-pressed:outline forced-colors:aria-pressed:outline-SystemColorHighlightColor motion-safe:transition-colors motion-safe:duration-[83ms]')

type EventViewProps = {
  eventsByDay: ReadonlyMap<string, CalendarEvent[]>
  categories: readonly EventCategory[]
  selected: Date
  today: Date
  onSelect: (date: Date) => void
  onEdit: (event: CalendarEvent) => void
}

export function CategoryDot({ category }: { category: EventCategory }) {
  return (
    <span aria-hidden="true" className={cn(
      'block size-2 shrink-0 rounded-full forced-colors:bg-SystemColorButtonTextColor forced-colors:[forced-color-adjust:none]',
      categoryStyles[category.tone].dot,
    )} />
  )
}

function EventChip({ event, category, onEdit, showTime = false }: {
  event: CalendarEvent
  category: EventCategory
  onEdit: EventViewProps['onEdit']
  showTime?: boolean
}) {
  return (
    <button
      type="button"
      aria-label={`${event.title}, ${category.label}, ${eventTime(event)}, ${formatDay(new Date(`${event.date}T00:00`))}`}
      title={`${event.title} · ${eventTime(event)}`}
      className={cn(
        'flex min-h-5 w-full min-w-0 items-center justify-center gap-1.5 rounded-sm px-1 text-start typography-caption hover:ring-1 hover:ring-inset hover:ring-current @min-[40rem]:justify-start @min-[40rem]:px-2',
        showTime && 'items-start justify-start px-2 py-1',
        focusStyle, categoryStyles[category.tone].chip,
      )}
      onClick={() => onEdit(event)}
    >
      <span className={cn(showTime && 'mt-1')}><CategoryDot category={category} /></span>
      <span className={cn('hidden min-w-0 @min-[40rem]:block', showTime && 'block')}>
        <span className="block truncate font-semibold">{event.title}</span>
        {showTime && <span className="block text-TextFillColorSecondary">{eventTime(event)}</span>}
      </span>
    </button>
  )
}

export function MonthView({ month, eventsByDay, categories, selected, today, onSelect, onEdit, onShowAll }: EventViewProps & {
  month: Date
  onShowAll: (day: Date) => void
}) {
  const monthNumber = month.getMonth()
  const rows = getCalendarRows('days', month, month, 1)
  const selectedKey = dateKey(selected)
  const todayKey = dateKey(today)

  return (
    <table aria-label="Monthly events" className="w-full table-fixed border-collapse">
      <thead className="bg-LayerFillColorDefault">
        <tr>
          {rows[0].map((date) => date && (
            <th key={dateKey(date)} scope="col" className="h-8 text-center typography-caption font-semibold text-TextFillColorSecondary @min-[40rem]:px-3 @min-[40rem]:text-start">
              {formatWeekday(date)}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.filter((row) => row.some((date) => date?.getMonth() === monthNumber)).map((row, index) => (
          <tr key={index}>
            {row.map((date) => {
              if (!date) return null
              const key = dateKey(date)
              const events = eventsByDay.get(key) ?? []
              const outside = date.getMonth() !== monthNumber

              return (
                <td key={key} className={cn(
                  'h-22 border-e border-t border-DividerStrokeColorDefault p-1 align-top last:border-e-0 @min-[40rem]:h-24 @min-[40rem]:p-1.5',
                  outside && 'bg-LayerFillColorDefault text-TextFillColorSecondary',
                )}>
                  <div className="flex items-center justify-center @min-[40rem]:justify-start">
                    <button
                      type="button"
                      aria-label={formatDay(date)}
                      aria-current={key === todayKey ? 'date' : undefined}
                      aria-pressed={key === selectedKey}
                      className={cn(dayStyle, key === todayKey && 'ring-1 ring-inset ring-AccentFillColorDefault')}
                      onClick={() => onSelect(date)}
                    >
                      {date.getDate()}
                    </button>
                  </div>
                  <div className="mt-1 space-y-0.5">
                    {events.slice(0, 2).map((event) => (
                      <EventChip key={event.id} event={event} category={categories.find(({ id }) => id === event.category)!} onEdit={onEdit} />
                    ))}
                    {events.length > 2 && (
                      <button
                        type="button"
                        aria-label={`Show all events for ${formatDay(date)}`}
                        className={cn(focusStyle, 'block w-full truncate rounded-sm text-center text-xs/4 text-TextFillColorSecondary hover:bg-SubtleFillColorSecondary @min-[40rem]:px-2 @min-[40rem]:text-start')}
                        onClick={() => onShowAll(date)}
                      >
                        +{events.length - 2}<span className="hidden @min-[40rem]:inline"> more</span>
                      </button>
                    )}
                  </div>
                </td>
              )
            })}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

export function AgendaList({ date, events, categories, onEdit }: {
  date: Date
  events: readonly CalendarEvent[]
  categories: readonly EventCategory[]
  onEdit: EventViewProps['onEdit']
}) {
  return (
    <div className="min-w-0">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-4 py-3">
        <h4 className="typography-body-strong">{formatDay(date)}</h4>
        <p role="status" className="typography-caption text-TextFillColorSecondary">
          {events.length ? `${events.length} ${events.length === 1 ? 'event' : 'events'}` : 'No events scheduled'}
        </p>
      </div>
      {events.length > 0 && (
        <ScrollView orientation="vertical" aria-label="Events for the selected date" className="max-h-60">
          <ul className="space-y-1 px-2 pb-2">
            {events.map((event) => {
              const category = categories.find(({ id }) => id === event.category)!
              return (
                <li key={event.id}>
                  <button
                    type="button"
                    className={cn(focusStyle, 'flex w-full items-start gap-3 rounded-sm px-3 py-2 text-start hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary')}
                    onClick={() => onEdit(event)}
                  >
                    <span className="mt-1.5 flex"><CategoryDot category={category} /></span>
                    <span className="min-w-0 flex-1">
                      <span className="block wrap-anywhere typography-body-strong">{event.title}</span>
                      <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5 typography-caption text-TextFillColorSecondary">
                        <span className="inline-flex items-center gap-1"><ClockIcon />{eventTime(event)}</span>
                        <span>{category.label}</span>
                      </span>
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </ScrollView>
      )}
    </div>
  )
}

export function RosterView({ days, eventsByDay, categories, selected, today, onSelect, onEdit, onAdd }: EventViewProps & {
  days: readonly Date[]
  onAdd: (date: Date, category: string) => void
}) {
  const selectedKey = dateKey(selected)
  const todayKey = dateKey(today)

  return (
    <ScrollView orientation="both" aria-label="Weekly shift roster" className="max-h-88" viewportClassName="[scroll-padding-inline:6.5rem_0.5rem]">
      <table className="w-full min-w-[49rem] table-fixed border-separate border-spacing-0">
        <thead className="sticky top-0 z-20 bg-SolidBackgroundFillColorQuarternary">
          <tr>
            <th scope="col" className="sticky start-0 z-10 w-24 bg-SolidBackgroundFillColorQuarternary px-3 text-start typography-caption font-semibold">Role</th>
            {days.map((date) => {
              const key = dateKey(date)
              return (
                <th scope="col" key={key} className="p-1 text-start">
                  <button
                    type="button"
                    aria-label={formatDay(date)}
                    aria-pressed={key === selectedKey}
                    aria-current={key === todayKey ? 'date' : undefined}
                    className={cn(dayStyle, 'h-8 w-full grid-cols-[auto_auto] justify-start gap-2 rounded-sm px-2', key === todayKey && 'ring-1 ring-inset ring-AccentFillColorDefault')}
                    onClick={() => onSelect(date)}
                  >
                    <span>{formatWeekday(date)}</span><span>{date.getDate()}</span>
                  </button>
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.id}>
              <th scope="row" className="sticky start-0 z-10 border-e border-t border-DividerStrokeColorDefault bg-SolidBackgroundFillColorQuarternary px-3 py-2 text-start align-top typography-caption font-semibold">
                <span className="flex items-center gap-2"><CategoryDot category={category} />{category.label}</span>
              </th>
              {days.map((date) => {
                const key = dateKey(date)
                const shifts = eventsByDay.get(key)?.filter(({ category: id }) => id === category.id) ?? []
                return (
                  <td key={key} className={cn('h-16 space-y-1 border-e border-t border-DividerStrokeColorDefault p-1.5 align-top last:border-e-0', key === selectedKey && 'bg-LayerFillColorDefault')}>
                    {shifts.map((event) => <EventChip key={event.id} event={event} category={category} onEdit={onEdit} showTime />)}
                    <button
                      type="button"
                      aria-label={`Add ${category.label} shift for ${formatDay(date)}`}
                      className={cn(focusStyle, 'h-5 w-full rounded-sm text-center typography-caption text-TextFillColorSecondary hover:bg-SubtleFillColorSecondary')}
                      onClick={() => onAdd(date, category.id)}
                    >
                      +
                    </button>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </ScrollView>
  )
}
