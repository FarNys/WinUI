import { moveCell } from '@/components/blocks/Calendar/calendarDates'
import type { EventCalendarProps } from '@/components/patterns/EventCalendar/EventCalendar'
import { dateKey, weekStart, type CalendarEvent } from '@/components/patterns/EventCalendar/eventCalendarModel'

export const eventCalendarSources = [
  { label: 'ReUI · Event Calendar', href: 'https://reui.io/blocks/application/event-calendar' },
  { label: 'WinUI · Calendar view', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/calendar-view' },
]

type EventSample = readonly [offset: number, title: string, start: string, end: string, category: string]

function seedEvents(anchor: Date, samples: readonly EventSample[]): CalendarEvent[] {
  return samples.map(([offset, title, start, end, category], index) => ({
    id: `sample-${index}`,
    title,
    start,
    end,
    category,
    date: dateKey(moveCell('days', anchor, offset)),
  }))
}

export function getEventCalendarExamples(today: Date) {
  const personalCalendars = [
    { id: 'work', label: 'Work', tone: 'accent' },
    { id: 'personal', label: 'Personal', tone: 'success' },
    { id: 'focus', label: 'Focus time', tone: 'caution' },
  ] as const
  const studioCalendars = [
    { id: 'studio', label: 'Studio', tone: 'accent' },
    { id: 'client', label: 'Clients', tone: 'success' },
    { id: 'hold', label: 'Holds', tone: 'caution' },
  ] as const
  const rosterRoles = [
    { id: 'desk', label: 'Front desk', tone: 'accent' },
    { id: 'support', label: 'Support', tone: 'success' },
    { id: 'lead', label: 'Team lead', tone: 'caution' },
  ] as const

  return [
    {
      variant: 'month',
      title: 'Personal calendar',
      description: 'Scan a month of meetings and personal commitments. Select a date to see its full schedule.',
      categories: personalCalendars,
      initialEvents: seedEvents(today, [
        [-12, 'Monthly planning', '10:00', '11:00', 'work'],
        [-9, 'Product review', '13:00', '14:00', 'work'],
        [-7, 'Writing time', '09:00', '11:00', 'focus'],
        [-5, 'Dinner with friends', '18:30', '20:00', 'personal'],
        [-3, 'Design sync', '10:00', '10:30', 'work'],
        [-1, 'Project handoff', '14:00', '15:00', 'work'],
        [0, 'Weekly planning', '09:30', '10:15', 'work'],
        [0, 'Roadmap draft', '11:00', '12:30', 'focus'],
        [0, 'Evening class', '17:00', '18:00', 'personal'],
        [2, 'Dentist appointment', '09:00', '10:00', 'personal'],
        [4, 'Design critique', '11:00', '12:00', 'work'],
        [5, 'Prototype session', '14:00', '16:00', 'focus'],
        [8, 'Coffee with Alex', '10:30', '11:30', 'personal'],
        [10, 'Team review', '13:00', '14:00', 'work'],
        [14, 'Reading time', '15:00', '16:00', 'focus'],
      ]),
      today,
    },
    {
      variant: 'agenda',
      title: 'Mini month and agenda',
      description: 'Use a compact date picker and calendar filters to find what is scheduled for a single day.',
      categories: studioCalendars,
      initialEvents: seedEvents(today, [
        [-1, 'Location walkthrough', '13:00', '14:00', 'client'],
        [0, 'Studio setup', '09:00', '09:45', 'studio'],
        [0, 'Website kickoff', '10:00', '11:00', 'client'],
        [0, 'Equipment pickup window', '13:00', '14:30', 'hold'],
        [0, 'Shot list review', '15:00', '15:30', 'studio'],
        [1, 'Portrait session', '10:00', '11:30', 'client'],
        [3, 'Lighting rehearsal', '14:00', '15:00', 'studio'],
        [6, 'Studio B hold', '11:00', '14:00', 'hold'],
      ]),
      today,
    },
    {
      variant: 'roster',
      title: 'Weekly shift roster',
      description: 'Compare coverage by role across a week. Select a shift to edit it or add one directly to a day and role.',
      categories: rosterRoles,
      initialEvents: seedEvents(weekStart(today), [
        [0, 'Maya Chen', '08:00', '16:00', 'desk'],
        [1, 'Theo Brooks', '08:00', '16:00', 'desk'],
        [2, 'Maya Chen', '08:00', '16:00', 'desk'],
        [3, 'Theo Brooks', '08:00', '16:00', 'desk'],
        [4, 'Maya Chen', '08:00', '16:00', 'desk'],
        [5, 'Lena Ortiz', '10:00', '16:00', 'desk'],
        [0, 'Nora Kim', '09:00', '17:00', 'support'],
        [2, 'Sam Patel', '10:00', '18:00', 'support'],
        [3, 'Nora Kim', '09:00', '17:00', 'support'],
        [4, 'Sam Patel', '10:00', '18:00', 'support'],
        [6, 'Nora Kim', '10:00', '16:00', 'support'],
        [0, 'Amir Khan', '09:00', '17:00', 'lead'],
        [1, 'Amir Khan', '09:00', '17:00', 'lead'],
        [3, 'Ella Martin', '11:00', '19:00', 'lead'],
        [4, 'Ella Martin', '11:00', '19:00', 'lead'],
      ]),
      today,
    },
  ] satisfies Array<EventCalendarProps & { title: string; description: string }>
}

export const eventCalendarExample = `import { EventCalendar } from '@/components/patterns/EventCalendar/EventCalendar'

<EventCalendar
  variant="agenda"
  today={new Date(2026, 11, 10)}
  categories={[{ id: 'studio', label: 'Studio', tone: 'accent' }]}
  initialEvents={[{
    id: 'studio-setup',
    title: 'Studio setup',
    date: '2026-12-10',
    start: '09:00',
    end: '09:45',
    category: 'studio',
  }]}
/>`
