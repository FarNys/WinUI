import { Dialog } from '@base-ui/react/dialog'
import { useDirection } from '@base-ui/react/direction-provider'
import { cn } from 'cn'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { useLocation } from '@/components/navigation'
import { ListViewLink, type ListViewLinkProps } from '@/components/blocks/ListView/ListViewLink'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { NavigationMenuIcon } from '@/components/icons/NavigationMenuIcon'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'

const expandedWidth = 768

export type NavigationViewProps = {
  /** Accessible name for the navigation landmark. */
  label: string
  /** Shown above the expanded pane and beside the narrow layout's menu button. */
  header?: ReactNode
  navigation: ReactNode
  children: ReactNode
  className?: string
}

function Pane({ label, navigation }: Pick<NavigationViewProps, 'label' | 'navigation'>) {
  const viewportRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    const currentLink = viewport?.querySelector('[aria-current="page"]')
    if (!viewport || !currentLink) return

    // Reveal a deep-linked destination without scrolling the page beside the pane.
    const visible = viewport.getBoundingClientRect()
    const item = currentLink.getBoundingClientRect()
    if (item.top < visible.top + 4) viewport.scrollTop += item.top - visible.top - 4
    else if (item.bottom > visible.bottom - 4) viewport.scrollTop += item.bottom - visible.bottom + 4
  }, [pathname])

  return (
    <ScrollView ref={viewportRef} orientation="vertical" className="flex-1" contentClassName="px-4 pt-3 pb-4">
      <nav aria-label={label} className="grid gap-4">
        {navigation}
      </nav>
    </ScrollView>
  )
}

function CompactPane({ label, header, navigation }: Omit<NavigationViewProps, 'children' | 'className'>) {
  const direction = useDirection()
  const { key } = useLocation()
  const [openLocation, setOpenLocation] = useState<string | null>(null)

  // Dismiss on navigation, including Back and Forward, without remounting the trigger.
  if (openLocation !== null && openLocation !== key) setOpenLocation(null)

  return (
    <Dialog.Root open={openLocation === key} onOpenChange={(open) => setOpenLocation(open ? key : null)}>
      <div className="flex min-h-14 shrink-0 items-center gap-2 border-b border-DividerStrokeColorDefault px-3 py-2">
        <Dialog.Trigger render={<Button variant="subtle" size="large" aria-label={`Open ${label} navigation`} icon={<NavigationMenuIcon />} />} />
        {header}
      </div>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-SmokeFillColorDefault data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-[83ms] motion-safe:ease-linear" />
        <Dialog.Popup
          dir={direction === 'rtl' ? direction : undefined}
          className={cn(
            'fixed inset-y-0 start-0 z-50 flex w-72 max-w-full flex-col border-e border-SurfaceStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorPrimary shadow-xl outline-none data-closed:pointer-events-none',
            'data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-[translate,opacity] motion-safe:duration-[167ms,83ms] motion-safe:ease-[cubic-bezier(0,0,0,1),linear]',
            'motion-safe:ltr:data-starting-style:-translate-x-full motion-safe:ltr:data-ending-style:-translate-x-full motion-safe:rtl:data-starting-style:translate-x-full motion-safe:rtl:data-ending-style:translate-x-full',
          )}
        >
          <div className="flex shrink-0 items-center justify-between gap-2 border-b border-DividerStrokeColorDefault py-2 ps-4 pe-3">
            <Dialog.Title className="typography-body-strong wrap-anywhere">{label} navigation</Dialog.Title>
            <Dialog.Close render={<Button variant="subtle" size="large" aria-label={`Close ${label} navigation`} icon={<DismissIcon />} />} />
          </div>
          <Pane label={label} navigation={navigation} />
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}

export function NavigationViewRoot({ label, header, navigation, className, children }: NavigationViewProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [expanded, setExpanded] = useState(false)

  useLayoutEffect(() => {
    const root = rootRef.current
    if (!root) return

    const observer = new ResizeObserver(([entry]) => setExpanded(entry.contentRect.width >= expandedWidth))
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={rootRef} className={cn('flex min-h-0 min-w-0', expanded ? 'flex-row' : 'flex-col', className)}>
      {expanded ? (
        <div className="flex w-56 shrink-0 flex-col border-e border-DividerStrokeColorDefault">
          {header != null && <div className="px-8 pt-8 pb-4">{header}</div>}
          <Pane label={label} navigation={navigation} />
        </div>
      ) : <CompactPane label={label} header={header} navigation={navigation} />}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
    </div>
  )
}

export function NavigationViewGroup({ label, children }: { label: string; children: ReactNode }) {
  const labelId = useId()

  return (
    <div className="min-w-0">
      <p id={labelId} className="mb-1 px-4 typography-caption wrap-anywhere text-TextFillColorSecondary">{label}</p>
      <ul aria-labelledby={labelId} className="grid gap-0.5">{children}</ul>
    </div>
  )
}

export function NavigationViewItem(props: ListViewLinkProps) {
  return <li className="min-w-0"><ListViewLink {...props} /></li>
}

