import { Menu } from '@base-ui/react/menu'
import { Menubar } from '@base-ui/react/menubar'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'

const triggerStyles = cva([
  'inline-flex min-h-control-medium items-center justify-center rounded-sm px-3 py-1 text-sm/5',
  'text-TextFillColorPrimary hover:bg-SubtleFillColorSecondary data-popup-open:bg-SubtleFillColorSecondary',
  'active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary',
  'data-disabled:bg-transparent data-disabled:text-TextFillColorDisabled',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
])

export type MenuBarRootProps = Omit<Menubar.Props, 'className' | 'render'> & { className?: string }
export type MenuBarTriggerProps = Omit<Menu.Trigger.Props, 'className' | 'render'> & { className?: string }

export function MenuBarRoot({ className, modal = false, ...props }: MenuBarRootProps) {
  return (
    <Menubar
      {...props}
      modal={modal}
      className={cn('flex flex-wrap items-center gap-0.5 data-[orientation=vertical]:flex-col data-[orientation=vertical]:items-start', className)}
    />
  )
}

export function MenuBarTrigger({ className, ...props }: MenuBarTriggerProps) {
  return <Menu.Trigger {...props} className={cn(triggerStyles(), className)} />
}
