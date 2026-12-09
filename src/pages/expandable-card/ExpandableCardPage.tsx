import { BellIcon } from '@/components/icons/BellIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { ExpandableCard } from '@/components/patterns/ExpandableCard'
import { Badge } from '@/components/primitives/Badge'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  expandableCardExample, expandableCardSources, notificationSample, orderSample, releaseSample,
} from './expandableCardPageData'

export function ExpandableCardPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="ExpandableCard"
        description="Keep a short summary visible and reveal related details or controls on demand."
        sources={expandableCardSources}
      />

      <div className="max-w-3xl space-y-3">
        <ExpandableCard>
          <ExpandableCard.Trigger
            icon={<CheckIcon />}
            description={orderSample.description}
            indicator={<Badge variant="tint" color="success" size="xsmall">{orderSample.status}</Badge>}
          >
            {orderSample.title}
          </ExpandableCard.Trigger>
          <ExpandableCard.Panel>
            <dl className="space-y-2">
              {orderSample.details.map(({ label, value }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <dt className="text-TextFillColorSecondary">{label}</dt>
                  <dd className="font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </ExpandableCard.Panel>
        </ExpandableCard>

        <ExpandableCard defaultOpen>
          <ExpandableCard.Trigger icon={<BellIcon />} description={notificationSample.description}>
            {notificationSample.title}
          </ExpandableCard.Trigger>
          <ExpandableCard.Panel>
            <div className="divide-y divide-DividerStrokeColorDefault">
              {notificationSample.preferences.map(({ id, label, description, defaultChecked }) => (
                <div key={id} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 first:pt-0 last:pb-0">
                  <div className="min-w-0">
                    <p id={`expandable-${id}-label`} className="typography-body-strong">{label}</p>
                    <p id={`expandable-${id}-description`} className="typography-caption text-TextFillColorSecondary">{description}</p>
                  </div>
                  <ToggleSwitch
                    aria-labelledby={`expandable-${id}-label`}
                    aria-describedby={`expandable-${id}-description`}
                    defaultChecked={defaultChecked}
                  />
                </div>
              ))}
            </div>
          </ExpandableCard.Panel>
        </ExpandableCard>

        <ExpandableCard>
          <ExpandableCard.Trigger
            icon={<FolderIcon />}
            description={releaseSample.description}
            indicator={<Badge variant="tint" size="xsmall">{releaseSample.version}</Badge>}
          >
            {releaseSample.title}
          </ExpandableCard.Trigger>
          <ExpandableCard.Panel>
            <ul className="list-disc space-y-2 ps-5 text-TextFillColorSecondary">
              {releaseSample.changes.map(change => <li key={change}>{change}</li>)}
            </ul>
          </ExpandableCard.Panel>
        </ExpandableCard>

        <GalleryExample>{expandableCardExample}</GalleryExample>
      </div>
    </div>
  )
}
