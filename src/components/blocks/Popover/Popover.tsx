import { Popover as BasePopover } from '@base-ui/react/popover'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { PopupMotion } from '@/components/blocks/PopupMotion'
import type { ComponentPropsWithRef } from 'react'
import { ScrollView, type ScrollViewProps } from '@/components/primitives/ScrollView'

const contentStyles = cva([
  'flex w-80 max-h-(--available-height) max-w-(--available-width) origin-(--transform-origin) flex-col',
  'rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault text-TextFillColorPrimary shadow-lg',
  'outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
  'data-closed:pointer-events-none forced-colors:border-SystemColorWindowTextColor',
])

export type PopoverContentProps = Omit<ComponentPropsWithRef<typeof BasePopover.Popup>, 'className' | 'render'> &
  Pick<BasePopover.Positioner.Props, 'align' | 'alignOffset' | 'side' | 'sideOffset' | 'collisionAvoidance'> & {
    className?: string
    container?: BasePopover.Portal.Props['container']
    viewportRef?: ScrollViewProps['ref']
    contentClassName?: ScrollViewProps['contentClassName']
  }

export function PopoverContent({
  align = 'start', alignOffset, side = 'bottom', sideOffset = 4, collisionAvoidance, container,
  children, className, onScroll, onScrollCapture, viewportRef, contentClassName, ...props
}: PopoverContentProps) {
  return (
    <BasePopover.Portal container={container}>
      <BasePopover.Positioner
        align={align}
        alignOffset={alignOffset}
        side={side}
        sideOffset={sideOffset}
        collisionAvoidance={collisionAvoidance}
        className="z-50 outline-none"
      >
        <BasePopover.Popup
          {...props}
          className={cn(contentStyles(), className)}
          render={(elementProps, { open, instant }) => (
            <PopupMotion elementProps={elementProps} open={open} instant={Boolean(instant)} exitScale={{ duration: 0.083, ease: [1, 0, 1, 1] }} />
          )}
        >
          <ScrollView
            ref={viewportRef}
            orientation="vertical"
            viewportClassName="overscroll-contain"
            contentClassName={cn('p-4', contentClassName)}
            onScroll={onScroll}
            onScrollCapture={onScrollCapture}
          >
            {children}
          </ScrollView>
        </BasePopover.Popup>
      </BasePopover.Positioner>
    </BasePopover.Portal>
  )
}

type PopoverTitleProps = Omit<ComponentPropsWithRef<typeof BasePopover.Title>, 'className'> & { className?: string }

export function PopoverTitle({ className, ...props }: PopoverTitleProps) {
  return <BasePopover.Title {...props} className={cn('typography-body-strong wrap-anywhere', className)} />
}

type PopoverDescriptionProps = Omit<ComponentPropsWithRef<typeof BasePopover.Description>, 'className'> & { className?: string }

export function PopoverDescription({ className, ...props }: PopoverDescriptionProps) {
  return <BasePopover.Description {...props} className={cn('typography-body wrap-anywhere text-TextFillColorSecondary', className)} />
}
