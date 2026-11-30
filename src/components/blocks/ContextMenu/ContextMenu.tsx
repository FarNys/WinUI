import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ScrollView } from '@/components/primitives/ScrollView'

const rowStyles = cva([
  'flex min-h-control-large min-w-0 cursor-default items-center gap-2 rounded-md px-2 py-1',
  'text-sm/5 text-TextFillColorPrimary outline-none',
  'data-highlighted:bg-SubtleFillColorSecondary data-popup-open:bg-SubtleFillColorSecondary',
  'active:bg-SubtleFillColorTertiary active:text-TextFillColorSecondary',
  'data-disabled:text-TextFillColorDisabled',
  'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
  'forced-colors:data-highlighted:[forced-color-adjust:none] forced-colors:data-highlighted:bg-SystemColorHighlightColor',
  'forced-colors:data-highlighted:text-SystemColorHighlightTextColor forced-colors:data-disabled:text-SystemColorGrayTextColor',
  'forced-colors:data-disabled:data-highlighted:text-SystemColorGrayTextColor',
])

const entrance = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

type StyledProps<T> = Omit<T, 'className' | 'render'> & { className?: string }
type ItemSlots = { startIcon?: ReactNode; shortcut?: ReactNode }

export type ContextMenuRootProps = BaseContextMenu.Root.Props
export type ContextMenuTriggerProps = ComponentPropsWithRef<typeof BaseContextMenu.Trigger>
export type ContextMenuContentProps = StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.Popup>> &
  Pick<BaseContextMenu.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset'> & {
    container?: BaseContextMenu.Portal.Props['container']
  }
export type ContextMenuItemProps = StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.Item>> & ItemSlots
export type ContextMenuCheckboxItemProps = StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.CheckboxItem>> & Pick<ItemSlots, 'shortcut'>
export type ContextMenuRadioItemProps = StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.RadioItem>> & Pick<ItemSlots, 'shortcut'>
export type ContextMenuSubTriggerProps = StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.SubmenuTrigger>> & Pick<ItemSlots, 'startIcon'>

export function ContextMenuTrigger({ onKeyDown, tabIndex = 0, ...props }: ContextMenuTriggerProps) {
  return (
    <BaseContextMenu.Trigger
      tabIndex={tabIndex}
      aria-haspopup="menu"
      aria-keyshortcuts="Shift+F10 ContextMenu"
      {...props}
      onKeyDown={(event) => {
        onKeyDown?.(event)
        if (event.defaultPrevented || (event.key !== 'ContextMenu' && !(event.key === 'F10' && event.shiftKey))) return

        // Use the focused element as the anchor for a keyboard invocation.
        const target = event.target
        if (!(target instanceof Element) || !event.currentTarget.contains(target)) return

        const rect = target.getBoundingClientRect()
        const clientX = getComputedStyle(target).direction === 'rtl' ? rect.right - 8 : rect.left + 8
        const handled = !target.dispatchEvent(new MouseEvent('contextmenu', {
          bubbles: true,
          cancelable: true,
          button: 2,
          clientX,
          clientY: rect.bottom,
        }))

        if (handled) event.preventDefault()
      }}
    />
  )
}

export function ContextMenuContent({
  align, alignOffset, side, sideOffset, container, className, children, onScroll, onScrollCapture, ...props
}: ContextMenuContentProps) {
  const reduceMotion = useReducedMotion()

  return (
    <BaseContextMenu.Portal container={container}>
      <BaseContextMenu.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset ?? 4}
        className="z-50 outline-none"
      >
        <BaseContextMenu.Popup
          {...props}
          className={cn(
            'flex max-h-(--available-height) w-72 max-w-(--available-width) origin-(--transform-origin) flex-col',
            'rounded-xl border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault/88 p-1.5 shadow-xl backdrop-blur-xl outline-none',
            'data-closed:pointer-events-none forced-colors:border-SystemColorWindowTextColor forced-colors:bg-SystemColorWindowColor',
            className,
          )}
          render={(popupProps, { open, instant }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              initial={open && !reduceMotion && !instant ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: open ? 1 : 0, scale: open || reduceMotion || instant ? 1 : 0.96 }}
              transition={reduceMotion || instant ? { duration: 0 } : open ? entrance : {
                scale: { ...entrance.scale, duration: 0.083 },
                opacity: entrance.opacity,
              }}
            />
          )}
        >
          <ScrollView
            orientation="vertical"
            tabIndex={-1}
            viewportClassName="overscroll-contain"
            onScroll={onScroll}
            onScrollCapture={onScrollCapture}
          >
            {children}
          </ScrollView>
        </BaseContextMenu.Popup>
      </BaseContextMenu.Positioner>
    </BaseContextMenu.Portal>
  )
}

function ItemLabel({ children, startIcon, shortcut, endIcon }: ItemSlots & { children: ReactNode; endIcon?: ReactNode }) {
  return (
    <>
      <span aria-hidden="true" className="grid size-5 shrink-0 place-items-center">{startIcon}</span>
      <span className="min-w-0 flex-1 wrap-anywhere">{children}</span>
      {shortcut != null && (
        <span aria-hidden="true" className="shrink-0 text-xs/4 opacity-70">{shortcut}</span>
      )}
      {endIcon}
    </>
  )
}

export function ContextMenuItem({ children, className, startIcon, shortcut, ...props }: ContextMenuItemProps) {
  return (
    <BaseContextMenu.Item {...props} className={cn(rowStyles(), className)}>
      <ItemLabel startIcon={startIcon} shortcut={shortcut}>{children}</ItemLabel>
    </BaseContextMenu.Item>
  )
}

export function ContextMenuSubTrigger({ children, className, startIcon, ...props }: ContextMenuSubTriggerProps) {
  return (
    <BaseContextMenu.SubmenuTrigger {...props} className={cn(rowStyles(), className)}>
      <ItemLabel
        startIcon={startIcon}
        endIcon={
          <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center opacity-70">
            <span className="size-1.5 rotate-45 border-e border-t border-current rtl:-rotate-45" />
          </span>
        }
      >
        {children}
      </ItemLabel>
    </BaseContextMenu.SubmenuTrigger>
  )
}

export function ContextMenuCheckboxItem({ children, className, shortcut, ...props }: ContextMenuCheckboxItemProps) {
  return (
    <BaseContextMenu.CheckboxItem {...props} className={cn(rowStyles(), className)}>
      <ItemLabel
        shortcut={shortcut}
        startIcon={<BaseContextMenu.CheckboxItemIndicator><CheckIcon /></BaseContextMenu.CheckboxItemIndicator>}
      >
        {children}
      </ItemLabel>
    </BaseContextMenu.CheckboxItem>
  )
}

export function ContextMenuRadioItem({ children, className, shortcut, ...props }: ContextMenuRadioItemProps) {
  return (
    <BaseContextMenu.RadioItem {...props} className={cn(rowStyles(), className)}>
      <ItemLabel
        shortcut={shortcut}
        startIcon={<BaseContextMenu.RadioItemIndicator className="size-2 rounded-full bg-current forced-colors:[forced-color-adjust:none]" />}
      >
        {children}
      </ItemLabel>
    </BaseContextMenu.RadioItem>
  )
}

export function ContextMenuSeparator({ className, ...props }: StyledProps<ComponentPropsWithRef<typeof BaseContextMenu.Separator>>) {
  return <BaseContextMenu.Separator {...props} className={cn('mx-1 my-1 border-t border-DividerStrokeColorDefault', className)} />
}
