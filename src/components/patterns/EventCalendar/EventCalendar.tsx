import { useId, useRef, useState } from 'react'
import { Calendar } from '@/components/blocks/Calendar'
import { moveCell, movePeriod, toCalendarDate } from '@/components/blocks/Calendar/calendarDates'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'
import { EventCalendarEditor } from './EventCalendarEditor'
import { AgendaList, CategoryDot, MonthView, RosterView } from './EventCalendarViews'
import { dateKey, formatMonth, formatWeek, weekDays, type CalendarEvent, type EventCategory } from './eventCalendarModel'

export type EventCalendarProps = {
  variant: 'month' | 'agenda' | 'roster'
  today: Date
  categories: readonly [EventCategory, ...EventCategory[]]
  initialEvents: readonly CalendarEvent[]
}

export function EventCalendar({ variant, today, categories, initialEvents }: EventCalendarProps) {
  const [events, setEvents] = useState(initialEvents)
  const [selected, setSelected] = useState(() => toCalendarDate(today))
  const [month, setMonth] = useState(selected)
  const [miniCalendarVersion, setMiniCalendarVersion] = useState(0)
  const [hidden, setHidden] = useState<string[]>([])
  const [editor, setEditor] = useState<{ draft: CalendarEvent; version: number }>()
  const [open, setOpen] = useState(false)
  const addButton = useRef<HTMLButtonElement>(null)
  const monthAgenda = useRef<HTMLDivElement>(null)
  const editorTrigger = useRef<HTMLElement>(null)
  const eventId = useId()
  const nextId = useRef(0)
  const agenda = variant === 'agenda'
  const roster = variant === 'roster'
  const days = weekDays(selected)
  const eventsByDay = new Map<string, CalendarEvent[]>()
  for (const event of events) {
    if (hidden.includes(event.category) || !categories.some(({ id }) => id === event.category)) continue
    const entries = eventsByDay.get(event.date)
    if (entries) entries.push(event)
    else eventsByDay.set(event.date, [event])
  }
  for (const entries of eventsByDay.values()) entries.sort((a, b) => a.start.localeCompare(b.start))

  function navigatePeriod(amount: number) {
    if (roster) {
      setSelected(moveCell('days', selected, amount * 7))
    } else {
      const next = movePeriod('days', month, amount)
      setMonth(next)
      setSelected(next)
    }
  }

  function goToToday() {
    const date = toCalendarDate(today)
    setSelected(date)
    setMonth(date)
    setMiniCalendarVersion((current) => current + 1)
  }

  function openEditor(draft: CalendarEvent) {
    const trigger = document.activeElement
    editorTrigger.current = trigger instanceof HTMLElement ? trigger : null
    setEditor((current) => ({ draft, version: (current?.version ?? 0) + 1 }))
    setOpen(true)
  }

  function addEvent(date: Date, category = categories.find(({ id }) => !hidden.includes(id))?.id ?? categories[0].id) {
    openEditor({ id: '', title: '', date: dateKey(date), start: '09:00', end: roster ? '17:00' : '10:00', category })
  }

  function saveEvent(event: CalendarEvent) {
    if (event.id) {
      setEvents((current) => current.map((entry) => entry.id === event.id ? event : entry))
    } else {
      const id = `${eventId}-${++nextId.current}`
      setEvents((current) => [...current, { ...event, id }])
    }
    const date = new Date(`${event.date}T00:00`)
    setSelected(date)
    setMonth(date)
    setHidden((current) => current.filter((id) => id !== event.category))
    if (agenda && event.date !== dateKey(selected)) setMiniCalendarVersion((current) => current + 1)
    setOpen(false)
  }

  const viewProps = { eventsByDay, categories, selected, today, onSelect: setSelected, onEdit: openEditor }
  const agendaList = <AgendaList date={selected} events={eventsByDay.get(dateKey(selected)) ?? []} categories={categories} onEdit={openEditor} />
  const periodLabel = roster ? 'week' : 'month'

  return (
    <div className="@container min-w-0 overflow-clip rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-DividerStrokeColorDefault p-3 @min-[40rem]:px-4">
        {agenda ? (
          <h3 className="typography-body-large-strong">Daily agenda</h3>
        ) : (
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <div className="flex gap-0.5">
              <Button variant="subtle" size="small" aria-label={`Previous ${periodLabel}`} icon={<ChevronDownIcon className="rotate-90" />} onClick={() => navigatePeriod(-1)} />
              <Button variant="subtle" size="small" aria-label={`Next ${periodLabel}`} icon={<ChevronDownIcon className="-rotate-90" />} onClick={() => navigatePeriod(1)} />
            </div>
            <h3 aria-live="polite" className="typography-body-large-strong tabular-nums">
              {roster ? formatWeek(days[0], days[6]) : formatMonth(month)}
            </h3>
          </div>
        )}
        <div className="flex flex-wrap gap-2">
          <Button size="small" onClick={goToToday}>Today</Button>
          <Button ref={addButton} size="small" variant="accent" onClick={() => addEvent(selected)}>
            {roster ? 'Add shift' : 'Add event'}
          </Button>
        </div>
      </div>
      {variant === 'month' && (
        <>
          <ul aria-label="Calendars" className="flex flex-wrap gap-x-4 gap-y-1 border-b border-DividerStrokeColorDefault px-4 py-2">
            {categories.map((category) => (
              <li key={category.id} className="flex items-center gap-2 typography-caption text-TextFillColorSecondary">
                <CategoryDot category={category} />{category.label}
              </li>
            ))}
          </ul>
          <MonthView {...viewProps} month={month} onShowAll={(date) => {
            setSelected(date)
            requestAnimationFrame(() => monthAgenda.current?.focus())
          }} />
          <div ref={monthAgenda} tabIndex={-1} role="region" aria-label="Selected date schedule" className="border-t border-DividerStrokeColorDefault focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
            {agendaList}
          </div>
        </>
      )}
      {agenda && (
        <div className="grid @min-[34rem]:grid-cols-[16rem_minmax(0,1fr)]">
          <div className="border-b border-DividerStrokeColorDefault bg-LayerFillColorDefault p-3 @min-[34rem]:border-e @min-[34rem]:border-b-0">
            <Calendar
              key={miniCalendarVersion}
              compact
              aria-label="Choose an agenda date"
              weekStartsOn={1}
              value={selected}
              onValueChange={setSelected}
              className="max-w-none border-transparent bg-transparent shadow-none"
            />
            <fieldset className="mt-3 flex flex-wrap gap-1">
              <legend className="mb-1 px-1 typography-caption font-semibold text-TextFillColorSecondary">Show calendars</legend>
              {categories.map((category) => (
                <Checkbox
                  key={category.id}
                  size="small"
                  checked={!hidden.includes(category.id)}
                  onCheckedChange={(checked) => setHidden((current) => checked
                    ? current.filter((id) => id !== category.id)
                    : [...current, category.id])}
                >
                  <span className="inline-flex items-center gap-2"><CategoryDot category={category} />{category.label}</span>
                </Checkbox>
              ))}
            </fieldset>
          </div>
          {agendaList}
        </div>
      )}
      {roster && <RosterView {...viewProps} days={days} onAdd={addEvent} />}
      {editor && (
        <EventCalendarEditor
          key={editor.version}
          draft={editor.draft}
          open={open}
          shift={roster}
          categories={categories}
          returnFocus={() => editorTrigger.current?.isConnected ? editorTrigger.current : addButton.current}
          onClose={() => setOpen(false)}
          onSave={saveEvent}
          onDelete={(id) => {
            setEvents((current) => current.filter((event) => event.id !== id))
            setOpen(false)
          }}
        />
      )}
    </div>
  )
}
