import { moveCell } from '@/components/blocks/Calendar/calendarDates'

export type EventCategory = {
  id: string
  label: string
  tone: 'accent' | 'success' | 'caution' | 'neutral'
}

export type CalendarEvent = {
  id: string
  title: string
  date: string
  start: string
  end: string
  category: string
}

export const categoryStyles = {
  accent: { dot: 'bg-AccentFillColorDefault', chip: 'bg-AccentFillColorDefault/10 text-AccentTextFillColorPrimary' },
  success: { dot: 'bg-SystemFillColorSuccess', chip: 'bg-SystemFillColorSuccessBackground text-SystemFillColorSuccess' },
  caution: { dot: 'bg-SystemFillColorCaution', chip: 'bg-SystemFillColorCautionBackground text-SystemFillColorCaution' },
  neutral: { dot: 'bg-SystemFillColorNeutral', chip: 'bg-SystemFillColorSolidNeutralBackground text-TextFillColorSecondary' },
} satisfies Record<EventCategory['tone'], { dot: string; chip: string }>

export const formatDay = new Intl.DateTimeFormat('en-US', { dateStyle: 'full' }).format
export const formatWeekday = new Intl.DateTimeFormat('en-US', { weekday: 'short' }).format
export const formatMonth = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format
const formatShortMonth = new Intl.DateTimeFormat('en-US', { month: 'short' }).format
const clock = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' })

export function dateKey(date: Date) {
  return [
    String(date.getFullYear()).padStart(4, '0'),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-')
}

export function weekStart(date: Date) {
  return moveCell('days', date, -((date.getDay() + 6) % 7))
}

export function weekDays(date: Date) {
  const first = weekStart(date)
  return Array.from({ length: 7 }, (_, index) => moveCell('days', first, index))
}

export function formatWeek(first: Date, last: Date) {
  const firstMonth = formatShortMonth(first)
  const lastMonth = formatShortMonth(last)
  const start = first.getFullYear() === last.getFullYear()
    ? `${firstMonth} ${first.getDate()}`
    : `${firstMonth} ${first.getDate()}, ${first.getFullYear()}`
  const end = firstMonth === lastMonth ? last.getDate() : `${lastMonth} ${last.getDate()}`
  return `${start} – ${end}, ${last.getFullYear()}`
}

function formatTime(time: string) {
  const [hours, minutes] = time.split(':').map(Number)
  return clock.format(Date.UTC(2000, 0, 1, hours, minutes))
}

export function eventTime(event: CalendarEvent) {
  return `${formatTime(event.start)} – ${formatTime(event.end)}`
}
