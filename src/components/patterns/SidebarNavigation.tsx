import { cn } from 'cn'
import { motion, useReducedMotion, type Transition } from 'motion/react'
import { useId, type ReactNode } from 'react'
import { Link, type To } from 'react-router'
import { listViewItemStyles } from '@/components/blocks/ListView/listViewItemStyles'
import { Tooltip } from '@/components/blocks/Tooltip'
import { ScrollView } from '@/components/primitives/ScrollView'

const iconTransition = { type: 'tween', duration: 0.25, ease: [0, 0, 0, 1] } satisfies Transition
const iconRest = { y: 0, scale: 1 }
const iconSelection = { y: [0, -2, 0], scale: [1, 1.14, 1] }

export type SidebarGroup = {
  label: string
  items: readonly {
    id: string
    label: string
    icon: ReactNode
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
  const reduceMotion = useReducedMotion()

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
                {group.items.map(({ id: itemId, label, icon, to }) => {
                  const isCurrent = currentId === itemId
                  const link = (
                    <Link
                      to={to}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={cn(
                        listViewItemStyles({ size: 'large' }),
                        'aria-[current=page]:font-semibold motion-safe:transition-colors motion-safe:duration-[83ms]',
                        'before:scale-y-0 aria-[current=page]:before:scale-y-100 motion-safe:before:transition-[scale] motion-safe:before:duration-[167ms] motion-safe:before:ease-[cubic-bezier(0,0,0,1)]',
                        collapsed ? 'justify-center px-0' : 'gap-2 px-2',
                      )}
                    >
                      <motion.span
                        aria-hidden="true"
                        className="inline-flex size-4 shrink-0 [&>*]:size-full"
                        initial={false}
                        animate={isCurrent && !reduceMotion ? iconSelection : iconRest}
                        transition={iconTransition}
                      >
                        {icon}
                      </motion.span>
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
