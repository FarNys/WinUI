import { Menu } from '@base-ui/react/menu'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { ScrollView } from '@/components/primitives/ScrollView'

const contentStyles = cva([
  'flex max-h-(--available-height) min-w-[min(10rem,var(--available-width))] origin-(--transform-origin) flex-col',
  'rounded-lg border border-SurfaceStrokeColorFlyout bg-AcrylicBackgroundFillColorDefault p-1 shadow-lg outline-none',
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
  ...props
}: MenuBarContentProps) {
  const reduceMotion = useReducedMotion()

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
          render={
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
                opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
              }}
            />
          }
        >
          <ScrollView tabIndex={-1} onScroll={onScroll} viewportClassName="overscroll-contain">
            {children}
          </ScrollView>
        </Menu.Popup>
      </Menu.Positioner>
    </Menu.Portal>
  )
}
