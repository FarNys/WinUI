import { CalendarIcon } from '@/components/icons/CalendarIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'

export const weeklyActivity = [
  { day: 'Monday', shortDay: 'Mon', completed: 3 },
  { day: 'Tuesday', shortDay: 'Tue', completed: 5 },
  { day: 'Wednesday', shortDay: 'Wed', completed: 4 },
  { day: 'Thursday', shortDay: 'Thu', completed: 7 },
  { day: 'Friday', shortDay: 'Fri', completed: 5 },
] as const

export const galleryTiles = [
  {
    title: 'Layout',
    description: 'Group related information into cards and give larger content its own space.',
    link: 'Explore Card',
    to: '/blocks/card',
    icon: GridIcon,
    wide: true,
  },
  {
    title: 'Navigation',
    description: 'Organize destinations in a sidebar and show which page is active.',
    link: 'Explore NavigationView',
    to: '/blocks/navigation-view',
    icon: NavigationMenuIcon,
    wide: true,
  },
  {
    title: 'Actions',
    description: 'Offer a clear next step.',
    link: 'Explore Button',
    to: '/components/button',
    icon: CheckIcon,
    wide: false,
  },
  {
    title: 'Dates',
    description: 'Choose a day from a calendar.',
    link: 'Explore Calendar',
    to: '/blocks/calendar',
    icon: CalendarIcon,
    wide: false,
  },
  {
    title: 'Progress',
    description: 'Show how much of a task is complete while work is under way.',
    link: 'Explore ProgressBar',
    to: '/components/progress-bar',
    icon: ClockIcon,
    wide: true,
  },
] as const

export const tripStops = [
  { time: '08:30', label: 'Meet at the trailhead' },
  { time: '10:00', label: 'Reach the lakeside' },
  { time: '11:30', label: 'Lunch at the overlook' },
] as const

export const bentoGridSources = [{
  label: 'Responsive layout guidance',
  href: 'https://learn.microsoft.com/en-us/windows/apps/design/layout/screen-sizes-and-breakpoints-for-responsive-design',
}]

export const bentoGridExample = `import { Card } from '@/components/blocks/Card'
import { BentoGrid } from '@/components/patterns/BentoGrid'
import { ProgressBar } from '@/components/primitives/ProgressBar'

export function ProjectOverview() {
  return (
    <BentoGrid columns={3}>
      <BentoGrid.Tile wide tall>
        <Card.Title>Weekly activity</Card.Title>
        <Card.Content>24 tasks completed this week</Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title>Sprint progress</Card.Title>
        <Card.Content>
          <ProgressBar value={75} aria-label="Sprint progress" />
        </Card.Content>
      </BentoGrid.Tile>
      <BentoGrid.Tile>
        <Card.Title>Next milestone</Card.Title>
        <Card.Content>Design review on Friday</Card.Content>
      </BentoGrid.Tile>
    </BentoGrid>
  )
}`
