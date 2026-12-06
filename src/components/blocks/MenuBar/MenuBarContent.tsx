import { Menu } from '@base-ui/react/menu'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { PopupMotion } from '@/components/blocks/PopupMotion'
import { ScrollView } from '@/components/primitives/ScrollView'

const contentStyles = cva([
  'flex max-h-(--available-height) min-w-[min(10rem,var(--available-width))] origin-(--transform-origin) flex-col',
  'rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none data-closed:pointer-events-none',
  'forced-colors:border-SystemColorButtonTextColor',
])

export type MenuBarContentProps = Omit<Menu.Popup.Props, 'className' | 'render'> &
  Pick<Menu.Positioner.Props, 'align' | 'side' | 'sideOffset'> & {
    className?: string
    container?: Menu.Portal.Props['container']
  }

export function MenuBarContent({
  align,
  className,
  container,
  side,
  sideOffset = 4,
  children,
  onScroll,
  onScrollCapture,
  ...props
}: MenuBarContentProps) {
  return (
    <Menu.Portal container={container}>
      <Menu.Positioner
        align={align}
        side={side}
        sideOffset={sideOffset}
        className="z-50 max-w-[min(20rem,var(--available-width))] outline-none"
      >
        <Menu.Popup
          {...props}
          className={cn(contentStyles(), className)}
          render={(elementProps, { open }) => (
            <PopupMotion elementProps={elementProps} open={open} />
          )}
        >
          <ScrollView orientation="vertical" tabIndex={-1} onScroll={onScroll} onScrollCapture={onScrollCapture} viewportClassName="overscroll-contain">
            {children}
          </ScrollView>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
}
