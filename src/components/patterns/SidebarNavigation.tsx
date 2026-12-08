import { cn } from 'cn'
import { useId, type ReactNode } from 'react'
import { Link, type To } from 'react-router'
import { listViewItemStyles } from '@/components/blocks/ListView/listViewItemStyles'
import { Tooltip } from '@/components/blocks/Tooltip'
import { ScrollView } from '@/components/primitives/ScrollView'

export type SidebarGroup = {
  label: string
  items: readonly {
    id: string
    label: string
    icon: ReactNode
    selectedIcon?: ReactNode
    to: To
  }[]
}

type SidebarNavigationProps = {
  id?: string
  label: string
  groups: readonly SidebarGroup[]
  currentId: string
  collapsed?: boolean
  className?: string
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

          return (
            <div key={group.label}>
              <p id={groupLabelId} className={collapsed ? 'sr-only' : 'mb-1 px-2 typography-caption text-TextFillColorSecondary'}>
                {group.label}
              </p>
              <ul aria-labelledby={groupLabelId} className="space-y-0.5">
                {group.items.map(({ id: itemId, label, icon, selectedIcon, to }) => {
                  const isCurrent = currentId === itemId
                  const link = (
                    <Link
                      to={to}
                      aria-current={isCurrent ? 'page' : undefined}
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
                    <li key={itemId}>
                      {collapsed ? (
                        <Tooltip.Root>
                          <Tooltip.Trigger render={link} />
                          <Tooltip.Content side="inline-end">{label}</Tooltip.Content>
                        </Tooltip.Root>
                      ) : link}
                    </li>
                  )
                })}
              </ul>
            </div>
          )
        })}
      </nav>
    </ScrollView>
  )
}
