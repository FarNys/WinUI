import { useState } from 'react'
import { DatePicker, type DatePickerRootProps, type DatePickerTriggerProps } from '@/components/blocks/DatePicker'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonSizes, buttonStates } from '@/pages/button/buttonPageData'
import { appointmentWindow, datePickerPage, initialDate } from './datePickerPageData'

const panel = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 sm:p-5'

function AppointmentPicker({ label, preview, size, ...props }: Omit<DatePickerRootProps, 'children'> & {
  label: string
  preview?: DatePickerTriggerProps['data-preview-state']
  size?: DatePickerTriggerProps['size']
}) {
  return (
    <DatePicker.Root {...props}>
      <DatePicker.Label>{label}</DatePicker.Label>
      <DatePicker.Trigger size={size} data-preview-state={preview} />
      <DatePicker.Content />
    </DatePicker.Root>
  )
}

export function DatePickerPage() {
  const [date, setDate] = useState<Date | null>(null)

  return (
    <ButtonGalleryLayout {...datePickerPage}>
      <section aria-labelledby="date-picker-selection">
        <h2 id="date-picker-selection" className="mb-4 typography-subtitle">Select a date</h2>
        <div className={panel}>
          <div className="w-full max-w-48">
            <AppointmentPicker
              label="Appointment date"
              defaultMonth={initialDate}
              value={date}
              onValueChange={setDate}
            />
          </div>
        </div>
      </section>

      <section aria-labelledby="date-picker-window">
        <h2 id="date-picker-window" className="mb-4 typography-subtitle">Limit available dates</h2>
        <form aria-label="Travel dates" className={panel} onSubmit={(event) => event.preventDefault()}>
          <p className="mb-4 typography-body text-TextFillColorSecondary">December 1, 2026 – January 5, 2027</p>
          <div className="flex flex-wrap items-end gap-3">
            <div className="w-full max-w-48">
              <AppointmentPicker label="Departure date" name="departureDate" defaultValue={initialDate} {...appointmentWindow} />
            </div>
            <Button type="reset" variant="subtle">Reset date</Button>
          </div>
        </form>
      </section>

      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div inert={!disabled} className="w-full max-w-48">
            <AppointmentPicker label="Appointment date" defaultValue={initialDate} preview={preview} disabled={disabled} />
          </div>
        )}
      />

      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ label, value }) => (
          <div className="w-full max-w-48">
            <AppointmentPicker label={`${label} date picker`} defaultValue={initialDate} size={value} />
          </div>
        )}
      />
    </ButtonGalleryLayout>
  )
}
