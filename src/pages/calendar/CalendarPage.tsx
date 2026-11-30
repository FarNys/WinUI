import { useState } from 'react'
import { Calendar } from '@/components/blocks/Calendar'
import { Checkbox } from '@/components/primitives/Checkbox'
import { ButtonGalleryLayout } from '@/pages/button/ButtonGalleryLayout'
import { boundedDates, calendarPage, initialDate } from './calendarPageData'

const panel = 'space-y-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3 sm:p-5'
const formatDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'long' }).format

export function CalendarPage() {
  const [date, setDate] = useState(initialDate)
  const [disabled, setDisabled] = useState(false)

  return (
    <ButtonGalleryLayout {...calendarPage}>
      <section aria-labelledby="calendar-selection-title">
        <h2 id="calendar-selection-title" className="mb-3 typography-subtitle">Select a date</h2>
        <div className={panel}>
          <Calendar value={date} onValueChange={setDate} />
          <p role="status" className="typography-body text-TextFillColorSecondary">
            Selected date <strong className="ml-1 font-semibold text-TextFillColorPrimary">{formatDate(date)}</strong>
          </p>
        </div>
      </section>

      <section aria-labelledby="calendar-compact-title">
        <h2 id="calendar-compact-title" className="mb-3 typography-subtitle">Compact calendar</h2>
        <div className={panel}>
          <Calendar compact defaultValue={initialDate} />
        </div>
      </section>

      <section aria-labelledby="calendar-bounds-title">
        <h2 id="calendar-bounds-title" className="mb-3 typography-subtitle">Limit available dates</h2>
        <div className={panel}>
          <p className="typography-body text-TextFillColorSecondary">December 1, 2026 – January 5, 2027</p>
          <Calendar {...boundedDates} defaultValue={initialDate} disabled={disabled} />
          <Checkbox checked={disabled} onCheckedChange={(checked) => setDisabled(checked === true)}>
            Disable calendar
          </Checkbox>
        </div>
      </section>
    </ButtonGalleryLayout>
  )
}
