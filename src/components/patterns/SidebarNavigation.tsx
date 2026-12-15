import { Collapsible } from '@base-ui/react/collapsible'
import { cn } from 'cn'
import { useId, useState, type ReactNode } from 'react'
import { Link, type To } from '@/components/navigation'
import { DisclosureChevron, DisclosurePanel } from '@/components/blocks/disclosure'
import { listViewItemStyles } from '@/components/blocks/ListView/listViewItemStyles'
import { Tooltip } from '@/components/blocks/Tooltip'
import { ScrollView } from '@/components/primitives/ScrollView'

type SidebarDestination = {
  id: string
  label: string
  icon: ReactNode
  selectedIcon?: ReactNode
  to: To
}

export type SidebarItem = SidebarDestination | {
  id: string
  label: string
  icon: ReactNode
  items: readonly SidebarItem[]
  defaultOpen?: boolean
}

export type SidebarGroup = {
  label: string
  items: readonly SidebarItem[]
  collapsible?: boolean
  defaultOpen?: boolean
}

type SidebarNavigationProps = {
  id?: string
  label: string
  groups: readonly SidebarGroup[]
  currentId: string
  collapsed?: boolean
  className?: string
}

function includesDestination(items: readonly SidebarItem[], currentId: string): boolean {
  return items.some((item) => 'items' in item ? includesDestination(item.items, currentId) : item.id === currentId)
}

function compactItems(items: readonly SidebarItem[]): SidebarDestination[] {
  return items.flatMap((item) => 'items' in item ? compactItems(item.items) : [item])
}

function SidebarDisclosure({ label, items, currentId, icon, defaultOpen = false, group = false }: {
  label: string
  items: readonly SidebarItem[]
  currentId: string
  icon?: ReactNode
  defaultOpen?: boolean
  group?: boolean
}) {
  const labelId = useId()
  const activeDestination = includesDestination(items, currentId) ? currentId : undefined
  const [previousDestination, setPreviousDestination] = useState(activeDestination)
  const [open, setOpen] = useState(defaultOpen || activeDestination !== undefined)

  // Reveal the active link after navigation while letting users close its section.
  if (previousDestination !== activeDestination) {
    setPreviousDestination(activeDestination)
    if (activeDestination !== undefined) setOpen(true)
  }

  return (
    <Collapsible.Root open={open} onOpenChange={setOpen}>
      <Collapsible.Trigger
        id={labelId}
        className={cn(
          listViewItemStyles({ size: group ? 'medium' : 'large' }),
          'gap-2 px-2',
          group && 'typography-caption font-semibold text-TextFillColorSecondary',
          !open && activeDestination !== undefined && 'bg-SubtleFillColorSecondary font-semibold before:h-2/5 before:bg-AccentFillColorDefault forced-colors:before:bg-SystemColorHighlightColor forced-colors:before:[forced-color-adjust:none]',
        )}
      >
        {icon != null && <span aria-hidden="true" className="inline-flex size-5 shrink-0 text-TextFillColorSecondary [&_svg]:size-full">{icon}</span>}
        <span className="min-w-0 flex-1 wrap-anywhere">{label}</span>
        <span className="inline-flex shrink-0 text-TextFillColorSecondary rtl:-scale-x-100">
          <DisclosureChevron open={open} closedAngle={-90} openAngle={0} />
        </span>
      </Collapsible.Trigger>
      <Collapsible.Panel render={(props) => (
        <DisclosurePanel {...props} open={open}>
          <ul aria-labelledby={labelId} className={cn('space-y-0.5 p-1', !group && 'ms-4 border-s border-DividerStrokeColorDefault ps-2')}>
            <SidebarItems items={items} currentId={currentId} />
          </ul>
        </DisclosurePanel>
      )} />
    </Collapsible.Root>
  )
}

function SidebarItems({ items, currentId, collapsed = false }: {
  items: readonly SidebarItem[]
  currentId: string
  collapsed?: boolean
}) {
  return (collapsed ? compactItems(items) : items).map((item) => {
    if ('items' in item) {
      return (
        <li key={item.id}>
          <SidebarDisclosure {...item} currentId={currentId} />
        </li>
      )
    }

    const { id, label, icon, selectedIcon, to } = item
    const link = (
      <Link
        to={to}
        aria-current={currentId === id ? 'page' : undefined}
        className={cn(
          listViewItemStyles({ size: 'large' }),
          'aria-[current=page]:bg-SolidBackgroundFillColorQuarternary aria-[current=page]:font-semibold motion-safe:transition-colors motion-safe:duration-[83ms]',
          'before:scale-y-0 aria-[current=page]:before:scale-y-100 motion-safe:before:transition-[scale] motion-safe:before:duration-[167ms] motion-safe:before:ease-[cubic-bezier(0,0,0,1)]',
          collapsed ? 'justify-center px-0' : 'gap-2 px-2',
        )}
      >
        <span aria-hidden="true" className="relative inline-flex size-5 shrink-0 [&_svg]:size-full">
          <span className={cn(
            'size-full text-TextFillColorSecondary',
            selectedIcon == null
              ? 'group-aria-[current=page]:text-AccentFillColorDefault'
              : 'group-aria-[current=page]:opacity-0 motion-safe:transition-opacity motion-safe:duration-[167ms] motion-safe:ease-linear',
          )}>
            {icon}
          </span>
          {selectedIcon != null && (
            <span className="absolute inset-0 text-AccentFillColorDefault [clip-path:inset(100%_0_0)] group-aria-[current=page]:[clip-path:inset(0)] motion-safe:transition-[clip-path] motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0,0,0,1)] forced-colors:text-SystemColorHighlightColor forced-colors:[forced-color-adjust:none]">
              {selectedIcon}
            </span>
          )}
        </span>
        <span className={collapsed ? 'sr-only' : 'min-w-0 wrap-anywhere'}>{label}</span>
      </Link>
    )

    return (
      <li key={id}>
        {collapsed ? (
          <Tooltip.Root>
            <Tooltip.Trigger render={link} />
            <Tooltip.Content side="inline-end">{label}</Tooltip.Content>
          </Tooltip.Root>
        ) : link}
      </li>
    )
  })
}

export function SidebarNavigation({ id, label, groups, currentId, collapsed = false, className }: SidebarNavigationProps) {
  const labelId = useId()

  return (
    <ScrollView
      orientation="vertical"
      className={cn('flex-1', className)}
      viewportClassName="overscroll-contain"
      contentClassName="p-2"
    >
      <nav id={id} aria-label={label} className={cn('grid', collapsed ? 'gap-2' : 'gap-3')}>
        {groups.map((group, index) => {
          const groupLabelId = `${labelId}-${index}`

          if (group.collapsible && !collapsed) {
            return <SidebarDisclosure key={group.label} {...group} currentId={currentId} group />
          }

          return (
            <div key={group.label}>
              <p id={groupLabelId} className={collapsed ? 'sr-only' : 'mb-1 px-2 typography-caption text-TextFillColorSecondary'}>
                {group.label}
              </p>
              <ul aria-labelledby={groupLabelId} className="space-y-0.5">
                <SidebarItems items={group.items} currentId={currentId} collapsed={collapsed} />
              </ul>
            </div>
          )
        })}
      </nav>
    </ScrollView>
  )
}
