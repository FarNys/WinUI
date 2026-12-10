import { cn } from 'cn'
import { useId, useState, type ReactNode } from 'react'
import { useLocation, type To } from 'react-router'
import { Drawer } from '@/components/blocks/Drawer'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'
import { SidebarNavigation, type SidebarGroup, type SidebarItem } from '@/components/patterns/SidebarNavigation'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { sidebarExample, sidebarSamples, sidebarSources, type SidebarDestination, type SidebarSample, type SidebarSampleItem } from './sidebarPageData'

function PreviewFrame({ sample, action, children }: { sample: SidebarSample; action?: ReactNode; children: ReactNode }) {
  const Icon = sample.icon

  return (
    <div className="@container overflow-clip rounded-lg border border-CardStrokeColorDefault bg-SolidBackgroundFillColorBase">
      <div className="flex min-h-12 items-center gap-2 border-b border-DividerStrokeColorDefault px-3 py-1.5">
        {action}
        <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-sm bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary [&>svg]:size-4">
          <Icon />
        </span>
        <p className="min-w-0 typography-body-strong wrap-anywhere">{sample.name}</p>
      </div>
      {children}
    </div>
  )
}

function DestinationPreview({ destination }: { destination: SidebarDestination }) {
  const titleId = useId()

  return (
    <ScrollView
      orientation="vertical"
      aria-labelledby={titleId}
      className="max-h-76 min-h-0 flex-1 bg-SolidBackgroundFillColorQuarternary"
      contentClassName="p-4 @min-[36rem]:p-6"
    >
      <div aria-live="polite" aria-atomic="true" className="mb-4">
        <h3 id={titleId} className="typography-subtitle wrap-anywhere">{destination.label}</h3>
        <p className="mt-1 typography-body wrap-anywhere text-TextFillColorSecondary">{destination.description}</p>
      </div>
      <ul className="max-w-2xl divide-y divide-DividerStrokeColorDefault rounded-md border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
        {destination.entries.map(({ label, detail }) => (
          <li key={label} className="grid gap-x-4 gap-y-1 px-3 py-3 @min-[36rem]:flex @min-[36rem]:items-baseline @min-[36rem]:justify-between">
            <span className="min-w-0 typography-body wrap-anywhere">{label}</span>
            <span className="typography-caption wrap-anywhere text-TextFillColorSecondary">{detail}</span>
          </li>
        ))}
      </ul>
    </ScrollView>
  )
}

function OverlayPreview({ sample, groups, currentId, children }: {
  sample: SidebarSample
  groups: SidebarGroup[]
  currentId: string
  children: ReactNode
}) {
  const { key } = useLocation()
  const [openLocation, setOpenLocation] = useState<string | null>(null)

  // Follow the current history entry so links, Back, and Forward dismiss the drawer.
  if (openLocation !== null && openLocation !== key) setOpenLocation(null)

  return (
    <Drawer.Root open={openLocation === key} onOpenChange={(open) => setOpenLocation(open ? key : null)}>
      <PreviewFrame sample={sample} action={(
        <Drawer.Trigger render={<Button variant="subtle" size="large" aria-label="Open project navigation" icon={<NavigationMenuIcon />} />} />
      )}>
        <div className="flex h-76 flex-col">{children}</div>
      </PreviewFrame>
      <Drawer.Content side="left">
        <Drawer.Header title={sample.name} closeLabel="Close project navigation" />
        <SidebarNavigation label={sample.name} groups={groups} currentId={currentId} />
      </Drawer.Content>
    </Drawer.Root>
  )
}

function InlinePreview({ sample, groups, currentId, children }: {
  sample: SidebarSample
  groups: SidebarGroup[]
  currentId: string
  children: ReactNode
}) {
  const navigationId = useId()
  const hasToggle = sample.variant === 'rail'
  const [railExpanded, setRailExpanded] = useState(false)
  const collapsed = hasToggle && !railExpanded

  return (
    <PreviewFrame sample={sample} action={hasToggle && (
      <Button
        variant="subtle"
        size="large"
        aria-label={collapsed ? 'Expand library sidebar' : 'Collapse library sidebar'}
        aria-controls={navigationId}
        aria-expanded={!collapsed}
        icon={<NavigationMenuIcon />}
        onClick={() => setRailExpanded(!railExpanded)}
      />
    )}>
      <div className={cn('flex min-w-0', collapsed ? 'h-76' : 'flex-col @min-[36rem]:h-76 @min-[36rem]:flex-row')}>
        <div className={cn(
          'flex min-h-0 shrink-0 flex-col border-DividerStrokeColorDefault motion-safe:transition-[width] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0,0,0,1)]',
          collapsed ? 'w-14 border-e' : 'max-h-60 border-b @min-[36rem]:max-h-none @min-[36rem]:w-52 @min-[36rem]:border-e @min-[36rem]:border-b-0',
        )}>
          <SidebarNavigation id={navigationId} label={sample.name} groups={groups} currentId={currentId} collapsed={collapsed} />
        </div>
        {children}
      </div>
    </PreviewFrame>
  )
}

function getDestinations(items: readonly SidebarSampleItem[]): SidebarDestination[] {
  return items.flatMap((item) => 'items' in item ? getDestinations(item.items) : [item])
}

function createSidebarItem(item: SidebarSampleItem, getDestinationTo: (id: string) => To): SidebarItem {
  const { id, label, icon: Icon } = item

  return 'items' in item
    ? { id, label, icon: <Icon />, items: item.items.map((child) => createSidebarItem(child, getDestinationTo)) }
    : { id, label, icon: <Icon />, selectedIcon: <Icon filled />, to: getDestinationTo(id) }
}

function SidebarPreview({ sample }: { sample: SidebarSample }) {
  const { search } = useLocation()
  const selectedId = new URLSearchParams(search).get(sample.variant)
  const destinations = sample.groups.flatMap(({ items }) => getDestinations(items))
  const destination = destinations.find(({ id }) => id === selectedId)
    ?? destinations.find(({ id }) => id === sample.defaultId)
    ?? destinations[0]
  function getDestinationTo(id: string) {
    const params = new URLSearchParams(search)
    params.set(sample.variant, id)
    return { search: `?${params}` }
  }

  const groups = sample.groups.map(({ items, ...group }) => ({
    ...group,
    items: items.map((item) => createSidebarItem(item, getDestinationTo)),
  }))

  const Preview = sample.variant === 'overlay' ? OverlayPreview : InlinePreview
  return (
    <Preview sample={sample} groups={groups} currentId={destination.id}>
      <DestinationPreview destination={destination} />
    </Preview>
  )
}

export function SidebarPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Sidebar"
        description="Organize app destinations in sidebars with groups, nested pages, a compact rail, or an overlay. Select a destination in any preview to see its content."
        sources={sidebarSources}
      />
      {sidebarSamples.map((sample) => (
        <section key={sample.variant} aria-labelledby={`${sample.variant}-sidebar-title`} className="space-y-3">
          <div>
            <h2 id={`${sample.variant}-sidebar-title`} className="typography-subtitle">{sample.title}</h2>
            <p className="mt-1 typography-body text-TextFillColorSecondary">{sample.description}</p>
          </div>
          <SidebarPreview sample={sample} />
        </section>
      ))}
      <GalleryExample>{sidebarExample}</GalleryExample>
    </div>
  )
}
