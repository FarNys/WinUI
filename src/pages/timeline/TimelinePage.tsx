import { useRef, useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { Timeline, type TimelineStatus } from '@/components/blocks/Timeline'
import { ClockIcon } from '@/components/icons/ClockIcon'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { releaseEvents, releaseMilestones, timelineExample, timelineSources } from './timelinePageData'

export function TimelinePage() {
  const [currentMilestone, setCurrentMilestone] = useState(1)
  const [animated, setAnimated] = useState(true)
  const viewportRef = useRef<HTMLDivElement>(null)
  const milestonesRef = useRef<HTMLOListElement>(null)
  const isLastMilestone = currentMilestone === releaseMilestones.length - 1

  function advanceMilestone() {
    const nextMilestone = isLastMilestone ? 0 : currentMilestone + 1
    setCurrentMilestone(nextMilestone)

    const viewport = viewportRef.current
    const milestone = milestonesRef.current?.children[nextMilestone]
    if (!viewport || !milestone) return

    const viewportBounds = viewport.getBoundingClientRect()
    const milestoneBounds = milestone.getBoundingClientRect()
    const leftOverflow = Math.min(0, milestoneBounds.left - viewportBounds.left)
    const rightOverflow = Math.max(0, milestoneBounds.right - viewportBounds.right)
    viewport.scrollBy({ left: leftOverflow || rightOverflow })
  }

  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Timeline"
        description="Show events in time order or track progress through a series of milestones."
        sources={timelineSources}
      />

      <section aria-labelledby="vertical-timeline-heading">
        <h2 id="vertical-timeline-heading" className="mb-4 typography-subtitle">Vertical timeline</h2>
        <Card className="p-4 sm:p-6">
          <Timeline.Root aria-label="Release activity">
            {releaseEvents.map(({ title, date, dateTime, description }, index) => (
              <Timeline.Item key={dateTime} indicator={index === 0 ? <ClockIcon /> : undefined}>
                <Timeline.Date dateTime={dateTime}>{date}</Timeline.Date>
                <Timeline.Title>{title}</Timeline.Title>
                <Timeline.Content>{description}</Timeline.Content>
              </Timeline.Item>
            ))}
          </Timeline.Root>
        </Card>
      </section>

      <section aria-labelledby="horizontal-timeline-heading">
        <h2 id="horizontal-timeline-heading" className="mb-4 typography-subtitle">Horizontal timeline</h2>
        <Card className="p-4 sm:p-6">
          <ScrollView ref={viewportRef} orientation="horizontal" aria-label="Release milestones">
            <Timeline.Root ref={milestonesRef} id="release-milestones" orientation="horizontal" animated={animated} className="min-w-[36rem] pb-3">
              {releaseMilestones.map(({ title, date, dateTime, description }, index) => {
                const status: TimelineStatus = index < currentMilestone ? 'completed' : index === currentMilestone ? 'current' : 'upcoming'

                return (
                  <Timeline.Item key={dateTime} status={status}>
                    <Timeline.Date dateTime={dateTime}>{date}</Timeline.Date>
                    <Timeline.Title>{title}</Timeline.Title>
                    <Timeline.Content>{description}</Timeline.Content>
                  </Timeline.Item>
                )
              })}
            </Timeline.Root>
          </ScrollView>
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <Button aria-controls="release-milestones" onClick={advanceMilestone}>
                {isLastMilestone ? 'Restart timeline' : 'Next milestone'}
              </Button>
              <p role="status" className="typography-caption text-TextFillColorSecondary">
                {releaseMilestones[currentMilestone].title} · {currentMilestone + 1} of {releaseMilestones.length}
              </p>
            </div>
            <ToggleSwitch checked={animated} onCheckedChange={setAnimated} onLabel={null} offLabel={null}>
              Animate transitions
            </ToggleSwitch>
          </div>
        </Card>
      </section>

      <GalleryExample notes={<p>Omit <code>orientation</code> for a vertical timeline. Set <code>status</code> on milestone items and add <code>animated</code> to animate status changes.</p>}>
        {timelineExample}
      </GalleryExample>
    </div>
  )
}
