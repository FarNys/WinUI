import { Menu } from '@base-ui/react/menu'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'

const rowStyles = cva([
  'relative flex min-h-control-small min-w-0 items-center gap-2 rounded-sm px-2 py-1 text-sm/5',
  'cursor-default wrap-anywhere text-TextFillColorPrimary outline-none',
  'data-popup-open:bg-SubtleFillColorSecondary data-highlighted:bg-SubtleFillColorSecondary',
  'active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary',
  'data-disabled:text-TextFillColorDisabled',
  'forced-colors:data-highlighted:[forced-color-adjust:none] forced-colors:data-highlighted:bg-SystemColorHighlightColor',
  'forced-colors:data-highlighted:text-SystemColorHighlightTextColor',
  'forced-colors:data-[disabled]:data-highlighted:text-SystemColorGrayTextColor',
])

export type MenuBarItemProps = Omit<Menu.Item.Props, 'className' | 'render'> & { className?: string }
export type MenuBarSubTriggerProps = Omit<Menu.SubmenuTrigger.Props, 'className' | 'render'> & { className?: string }
export type MenuBarGroupLabelProps = Omit<Menu.GroupLabel.Props, 'className' | 'render'> & { className?: string }
export type MenuBarSeparatorProps = Omit<Menu.Separator.Props, 'className' | 'render'> & { className?: string }

export function MenuBarItem({ className, ...props }: MenuBarItemProps) {
  return <Menu.Item {...props} className={cn(rowStyles(), className)} />
}

export function MenuBarSubTrigger({ children, className, ...props }: MenuBarSubTriggerProps) {
  return (
    <Menu.SubmenuTrigger {...props} className={cn(rowStyles(), 'justify-between', className)}>
      <span className="min-w-0">{children}</span>
      <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
        <span className="size-1.5 rotate-45 border-e border-t border-current rtl:-rotate-45" />
      </span>
    </Menu.SubmenuTrigger>
  )
}

export function MenuBarGroupLabel({ className, ...props }: MenuBarGroupLabelProps) {
  return (
    <Menu.GroupLabel
      {...props}
      className={cn('px-2 pt-2 pb-1 text-xs/4 font-semibold text-TextFillColorSecondary', className)}
    />
  )
}

export function MenuBarSeparator({ className, ...props }: MenuBarSeparatorProps) {
  return <Menu.Separator {...props} className={cn('mx-2 my-1 border-t border-DividerStrokeColorDefault', className)} />
}
