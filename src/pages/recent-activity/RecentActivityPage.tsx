import { useState } from 'react'
import { RecentActivityInbox, RecentActivityList, RecentActivityTimeline } from '@/components/patterns/RecentActivity'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  activityInboxExample,
  activityInboxItems,
  activityListExample,
  activityTimelineExample,
  activityTimelineGroups,
  deploymentHistory,
  deploymentHistoryExample,
  recentUpdates,
  workspaceEvents,
  workspaceEventsExample,
} from './recentActivityPageData'

export function RecentActivityPage() {
  const [inboxItems, setInboxItems] = useState(activityInboxItems)

  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Recent Activity"
        description="Show the latest updates in a compact list, group events by date, or let people catch up on unread activity."
      />
      <div className="grid items-start gap-6 @min-[46rem]:grid-cols-2">
        <div className="min-w-0 space-y-3">
          <RecentActivityList title="Recent updates" items={recentUpdates} />
          <GalleryExample summary="Compact list example">{activityListExample}</GalleryExample>
        </div>
        <div className="min-w-0 space-y-3">
          <RecentActivityTimeline title="Workspace timeline" groups={activityTimelineGroups} />
          <GalleryExample summary="Grouped timeline example">{activityTimelineExample}</GalleryExample>
        </div>
        <div className="min-w-0 space-y-3">
          <RecentActivityList title="Workspace events" items={workspaceEvents} />
          <GalleryExample summary="Workspace events example">{workspaceEventsExample}</GalleryExample>
        </div>
        <div className="min-w-0 space-y-3">
          <RecentActivityTimeline title="Deployment history" groups={deploymentHistory} />
          <GalleryExample summary="Deployment history example">{deploymentHistoryExample}</GalleryExample>
        </div>
      </div>
      <div className="space-y-3">
        <RecentActivityInbox
          title="Team inbox"
          items={inboxItems}
          onMarkAllRead={() => setInboxItems(current => current.map(item => ({ ...item, unread: false })))}
        />
        <GalleryExample summary="Activity inbox example">{activityInboxExample}</GalleryExample>
      </div>
    </div>
  )
}
