import { useState } from 'react'
import { EventCalendar } from '@/components/patterns/EventCalendar/EventCalendar'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { eventCalendarExample, eventCalendarSources, getEventCalendarExamples } from './eventCalendarPageData'

export function EventCalendarPage() {
  const [examples] = useState(() => getEventCalendarExamples(new Date()))

  return (
    <div className="min-w-0 space-y-8">
      <GalleryHeader
        title="Event Calendar"
        description="Schedule events in a month grid, a daily agenda, or a weekly roster."
        sources={eventCalendarSources}
      />
      {examples.map(({ variant, title, description, ...props }) => (
        <section key={variant} aria-labelledby={`event-calendar-${variant}`} className="min-w-0 space-y-3">
          <div>
            <h2 id={`event-calendar-${variant}`} className="typography-subtitle">{title}</h2>
            <p className="typography-body text-TextFillColorSecondary">{description}</p>
          </div>
          <EventCalendar variant={variant} {...props} />
        </section>
      ))}
      <GalleryExample>{eventCalendarExample}</GalleryExample>
    </div>
  )
}
