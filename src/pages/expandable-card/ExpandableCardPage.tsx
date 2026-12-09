import { useState } from 'react'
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

function OrderCard() {
  return (
    <ExpandableCard
      title={orderSample.title}
      summary={orderSample.summary}
      icon={<CheckIcon />}
      iconClassName="bg-SystemFillColorSuccessBackground text-SystemFillColorSuccess"
      indicator={<Badge variant="tint" color="success" size="xsmall">{orderSample.status}</Badge>}
    >
      <div className="space-y-5">
        <section>
          <h3 className="mb-2 typography-body-strong">Order items</h3>
          <ul className="divide-y divide-DividerStrokeColorDefault">
            {orderSample.items.map(({ name, quantity, price }) => (
              <li key={name} className="flex items-center justify-between gap-3 py-2 typography-body">
                <span className="min-w-0 wrap-anywhere"><span className="text-TextFillColorSecondary">{quantity} × </span>{name}</span>
                <span className="shrink-0">{price}</span>
              </li>
            ))}
          </ul>
          <dl className="flex justify-between gap-3 border-t border-DividerStrokeColorDefault pt-2 typography-body-strong">
            <dt>Total</dt>
            <dd>{orderSample.total}</dd>
          </dl>
        </section>
        <section className="rounded-lg border border-CardStrokeColorDefault bg-SubtleFillColorSecondary p-3">
          <h3 className="typography-body-strong">{orderSample.delivery.title}</h3>
          <p className="mt-1 typography-body text-TextFillColorSecondary">{orderSample.delivery.description}</p>
        </section>
      </div>
    </ExpandableCard>
  )
}

function NotificationCard() {
  const [preferences, setPreferences] = useState(() => Object.fromEntries(
    notificationSample.preferences.map(({ id, defaultChecked }) => [id, defaultChecked]),
  ))
  const enabled = notificationSample.preferences.filter(({ id }) => preferences[id]).length

  return (
    <ExpandableCard
      title={notificationSample.title}
      summary={notificationSample.summary}
      icon={<BellIcon />}
      iconClassName="bg-AccentFillColorDefault/10 text-AccentTextFillColorPrimary"
      indicator={<Badge variant="tint" color="informative" size="xsmall">{enabled} of {notificationSample.preferences.length} on</Badge>}
    >
      <div className="divide-y divide-DividerStrokeColorDefault">
        {notificationSample.preferences.map(({ id, label, description }) => (
          <div key={id} className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
            <div className="min-w-0 flex-1 wrap-anywhere">
              <p id={`expandable-${id}-label`} className="typography-body-strong">{label}</p>
              <p id={`expandable-${id}-description`} className="mt-1 typography-caption text-TextFillColorSecondary">{description}</p>
            </div>
            <ToggleSwitch
              aria-labelledby={`expandable-${id}-label`}
              aria-describedby={`expandable-${id}-description`}
              checked={preferences[id]}
              onCheckedChange={checked => setPreferences(current => ({ ...current, [id]: checked }))}
            />
          </div>
        ))}
      </div>
    </ExpandableCard>
  )
}

function ReleaseCard() {
  return (
    <ExpandableCard
      title={releaseSample.title}
      summary={releaseSample.summary}
      icon={<FolderIcon />}
      iconClassName="bg-SystemFillColorCautionBackground text-SystemFillColorCaution"
      indicator={<Badge variant="tint" color="brand" size="xsmall">{releaseSample.version}</Badge>}
    >
      <ul className="divide-y divide-DividerStrokeColorDefault">
        {releaseSample.changes.map(({ title, description }) => (
          <li key={title} className="py-3 first:pt-0 last:pb-0">
            <h3 className="typography-body-strong">{title}</h3>
            <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
          </li>
        ))}
      </ul>
    </ExpandableCard>
  )
}

export function ExpandableCardPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="ExpandableCard"
        description="Select a compact card to expand it into a focused view with more detail."
        sources={expandableCardSources}
      />

      <ul aria-label="Expandable card examples" className="grid gap-3 @min-[30rem]:grid-cols-2 @min-[39rem]:grid-cols-3">
        <li className="min-w-0"><OrderCard /></li>
        <li className="min-w-0"><NotificationCard /></li>
        <li className="min-w-0"><ReleaseCard /></li>
      </ul>

      <GalleryExample>{expandableCardExample}</GalleryExample>
    </div>
  )
}
