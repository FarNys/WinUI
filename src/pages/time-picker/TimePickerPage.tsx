import { useState } from 'react'
import { TimePicker, type TimePickerRootProps, type TimePickerTriggerProps } from '@/components/blocks/TimePicker'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout, ButtonGallerySamples } from '@/pages/button/ButtonGalleryLayout'
import { buttonSizes, buttonStates } from '@/pages/button/buttonPageData'
import { initialTime, timePickerPage } from './timePickerPageData'

const panel = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 sm:p-5'

function AppointmentTime({ label, preview, size, ...props }: Omit<TimePickerRootProps, 'children'> & {
  label: string
  preview?: TimePickerTriggerProps['data-preview-state']
  size?: TimePickerTriggerProps['size']
}) {
  return (
    <TimePicker.Root {...props}>
      <TimePicker.Label>{label}</TimePicker.Label>
      <TimePicker.Trigger size={size} data-preview-state={preview} />
      <TimePicker.Content />
    </TimePicker.Root>
  )
}

export function TimePickerPage() {
  const [time, setTime] = useState<string | null>(null)

  return (
    <ButtonGalleryLayout {...timePickerPage}>
      <section aria-labelledby="time-picker-selection">
        <h2 id="time-picker-selection" className="mb-4 typography-subtitle">Select a time</h2>
        <div className={panel}>
          <div className="w-full max-w-48">
            <AppointmentTime label="Appointment time" value={time} onValueChange={setTime} />
          </div>
        </div>
      </section>

      <section aria-labelledby="time-picker-default">
        <h2 id="time-picker-default" className="mb-4 typography-subtitle">Default time</h2>
        <form aria-label="Departure time" className={`${panel} flex flex-wrap items-end gap-3`} onSubmit={(event) => event.preventDefault()}>
          <div className="w-full max-w-48">
            <AppointmentTime label="Departure time" name="departureTime" defaultValue={initialTime} />
          </div>
          <Button type="reset" variant="subtle">Reset time</Button>
        </form>
      </section>

      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div inert={!disabled} className="w-full max-w-48">
            <AppointmentTime label="Appointment time" defaultValue={initialTime} preview={preview} disabled={disabled} />
          </div>
        )}
      />

      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ label, value }) => (
          <div className="w-full max-w-48">
            <AppointmentTime label={`${label} time picker`} defaultValue={initialTime} size={value} />
          </div>
        )}
      />
    </ButtonGalleryLayout>
  )
}
