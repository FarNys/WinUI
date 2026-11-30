export const initialTime = '21:30'

export const timePickerPage = {
  title: 'TimePicker',
  description: 'Choose hours and minutes in 24-hour format.',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/TimePicker/TimePickerPage.xaml',
  sourceLabel: 'WinUI Gallery TimePicker',
  example: `import { useState } from 'react'
import { TimePicker } from '@/components/blocks/TimePicker'

function AppointmentTime() {
  const [time, setTime] = useState<string | null>(null)

  return (
    <TimePicker.Root name="appointmentTime" value={time} onValueChange={setTime}>
      <TimePicker.Label>Appointment time</TimePicker.Label>
      <TimePicker.Trigger />
      <TimePicker.Content />
    </TimePicker.Root>
  )
}`,
}
