export type CalendarView = 'days' | 'months' | 'years'
export type Weekday = 0 | 1 | 2 | 3 | 4 | 5 | 6

// Work with local calendar dates so navigation does not depend on the length of a day.
export function calendarDate(year: number, month = 0, day = 1) {
  const date = new Date(0)
  date.setFullYear(year, month, day)
  date.setHours(0, 0, 0, 0)
  return date
}

export function toCalendarDate(date: Date) {
  return calendarDate(date.getFullYear(), date.getMonth(), date.getDate())
}

export function clampDate(date: Date, min: Date, max: Date) {
  if (date < min) return min
  if (date > max) return max
  return date
}

function moveMonths(date: Date, amount: number) {
  const year = date.getFullYear()
  const month = date.getMonth() + amount
  const lastDay = calendarDate(year, month + 1, 0).getDate()
  return calendarDate(year, month, Math.min(date.getDate(), lastDay))
}

export function moveCell(view: CalendarView, date: Date, amount: number) {
  switch (view) {
    case 'days': return calendarDate(date.getFullYear(), date.getMonth(), date.getDate() + amount)
    case 'months': return moveMonths(date, amount)
    case 'years': return moveMonths(date, amount * 12)
  }
}

export function movePeriod(view: CalendarView, date: Date, amount: number) {
  const monthsPerPeriod = { days: 1, months: 12, years: 120 }
  return moveMonths(date, amount * monthsPerPeriod[view])
}

export function periodStart(view: CalendarView, date: Date) {
  const year = date.getFullYear()
  switch (view) {
    case 'days': return calendarDate(year, date.getMonth())
    case 'months': return calendarDate(year)
    case 'years': return calendarDate(Math.floor(year / 10) * 10)
  }
}

export function cellStart(view: CalendarView, date: Date) {
  if (view === 'days') return toCalendarDate(date)
  return periodStart(view === 'months' ? 'days' : 'months', date)
}

export function getCalendarRows(view: CalendarView, date: Date, min: Date, weekStartsOn: Weekday) {
  const start = periodStart(view, date)
  const columns = view === 'days' ? 7 : 4
  const rowCount = view === 'days' ? 6 : 4
  const firstDayOffset = (start.getDay() - weekStartsOn + 7) % 7
  const first = view === 'days'
    ? moveCell(view, start, -firstDayOffset)
    : cellStart(view, start < min ? min : start)
  const nextDecade = movePeriod('years', start, 1)

  return Array.from({ length: rowCount }, (_, row) =>
    Array.from({ length: columns }, (_, column) => {
      const cell = moveCell(view, first, row * columns + column)
      return view === 'years' && cell >= nextDecade ? null : cell
    }),
  )
}
