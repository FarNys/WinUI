import type { CalendarProps } from '@/components/blocks/Calendar'

export const initialDate = new Date(2026, 11, 2)

export const boundedDates = {
  minDate: new Date(2026, 11, 1),
  maxDate: new Date(2027, 0, 5),
} satisfies Pick<CalendarProps, 'minDate' | 'maxDate'>

export const calendarPage = {
  title: 'Calendar',
  description: 'Select a date or browse by month, year, and decade.',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/CalendarView/CalendarViewPage.xaml',
  sourceLabel: 'WinUI Gallery CalendarView',
  example: `import { useState } from 'react'
import { Calendar } from '@/components/blocks/Calendar'

function AppointmentCalendar() {
  const [date, setDate] = useState<Date | null>(null)

  return (
    <Calendar
      compact
      value={date}
      onValueChange={setDate}
      minDate={new Date(2026, 11, 1)}
      maxDate={new Date(2027, 0, 5)}
    />
  )
}`,
}
