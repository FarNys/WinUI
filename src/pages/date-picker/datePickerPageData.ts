import type { DatePickerRootProps } from '@/components/blocks/DatePicker'

export const initialDate = new Date(2026, 11, 2)

export const appointmentWindow = {
  minDate: new Date(2026, 11, 1),
  maxDate: new Date(2027, 0, 5),
} satisfies Pick<DatePickerRootProps, 'minDate' | 'maxDate'>

export const datePickerPage = {
  title: 'DatePicker',
  description: 'Choose a single date from a compact calendar.',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/CalendarDatePicker/CalendarDatePickerPage.xaml',
  sourceLabel: 'WinUI Gallery CalendarDatePicker',
  example: `import { useState } from 'react'
import { DatePicker } from '@/components/blocks/DatePicker'

function AppointmentDate() {
  const [date, setDate] = useState<Date | null>(null)

  return (
    <DatePicker.Root name="appointmentDate" value={date} onValueChange={setDate}>
      <DatePicker.Label>Appointment date</DatePicker.Label>
      <DatePicker.Trigger placeholder="Select a date" />
      <DatePicker.Content />
    </DatePicker.Root>
  )
}`,
}
