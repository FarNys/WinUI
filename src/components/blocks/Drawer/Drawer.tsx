import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps, type Transition } from 'motion/react'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'
import { ScrollView, type ScrollViewProps } from '@/components/primitives/ScrollView'

const panelStyles = cva(
  'pointer-events-auto absolute flex min-h-0 max-w-full flex-col overflow-clip border-SurfaceStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorPrimary shadow-xl outline-none data-closed:pointer-events-none forced-colors:border-SystemColorWindowTextColor',
  {
    variants: {
      side: {
        left: 'inset-y-0 left-0 w-(--drawer-size) rounded-r-lg border-r',
        right: 'inset-y-0 right-0 w-(--drawer-size) rounded-l-lg border-l',
        bottom: 'inset-x-0 bottom-0 max-h-[min(var(--drawer-size),85dvh)] w-full rounded-t-lg border-t pb-[env(safe-area-inset-bottom)]',
      },
      size: {
        small: '[--drawer-size:20rem]',
        medium: '[--drawer-size:25rem]',
        large: '[--drawer-size:35rem]',
      },
    },
    defaultVariants: { side: 'right', size: 'small' },
  },
)

const slideTransition = { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] } satisfies Transition

const panelTransition = {
  x: slideTransition,
  y: slideTransition,
  opacity: { type: 'tween', duration: 0.167, ease: 'linear' },
} satisfies Transition

const panelOrigin = { x: '0%', y: '0%' }
const panelOffsets = {
  left: { ...panelOrigin, x: '-100%' },
  right: { ...panelOrigin, x: '100%' },
  bottom: { ...panelOrigin, y: '100%' },
}

type DrawerVariants = VariantProps<typeof panelStyles>

export type DrawerRootProps<Payload = unknown> = Omit<BaseDialog.Root.Props<Payload>, 'modal'>

export type DrawerContentProps = Omit<ComponentPropsWithRef<typeof BaseDialog.Popup>, 'className' | 'render' | 'role' | 'aria-modal'> & {
  className?: string
  side?: NonNullable<DrawerVariants['side']>
  /** Width for left and right panels. Maximum height for bottom panels. */
  size?: NonNullable<DrawerVariants['size']>
}

export type DrawerHeaderProps = Omit<ComponentPropsWithRef<'div'>, 'title'> & {
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
}

export type DrawerBodyProps = Omit<ScrollViewProps, 'orientation'>

export type DrawerCloseProps = ButtonProps & { type?: never }

export function DrawerRoot<Payload>(props: DrawerRootProps<Payload>) {
  return <BaseDialog.Root {...props} modal />
}

function DrawerPanel({ open, side, ...props }: HTMLMotionProps<'div'> & {
  open: boolean
  side: NonNullable<DrawerContentProps['side']>
}) {
  const reduceMotion = useReducedMotion()
  const offset = panelOffsets[side]

  return (
    <motion.div
      {...props}
      initial={!reduceMotion && open ? { ...offset, opacity: 0 } : false}
      animate={{ ...(open || reduceMotion ? panelOrigin : offset), opacity: open ? 1 : 0 }}
      transition={reduceMotion ? { duration: 0 } : panelTransition}
    />
  )
}

export function DrawerContent({ side = 'right', size, className, ...props }: DrawerContentProps) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop className="fixed inset-0 z-50 bg-SmokeFillColorDefault data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-[167ms] motion-safe:ease-linear" />
      <BaseDialog.Viewport className="pointer-events-none fixed inset-0 z-50 overflow-clip">
        <BaseDialog.Popup
          {...props}
          aria-modal="true"
          className={cn(panelStyles({ side, size }), className)}
          render={(popupProps, { open }) => (
            <DrawerPanel {...popupProps as HTMLMotionProps<'div'>} open={open} side={side} />
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  )
}

export function DrawerHeader({ title, description, closeLabel = 'Close drawer', className, children, ...props }: DrawerHeaderProps) {
  return (
    <div {...props} className={cn('shrink-0 space-y-2 border-b border-CardStrokeColorDefault px-5 py-4', className)}>
      <div className="flex items-start justify-between gap-3">
        <BaseDialog.Title className="typography-subtitle wrap-anywhere">{title}</BaseDialog.Title>
        <DrawerClose variant="subtle" size="small" icon={<DismissIcon />} aria-label={closeLabel} />
      </div>
      {description != null && (
        <BaseDialog.Description className="typography-body wrap-anywhere text-TextFillColorSecondary">
          {description}
        </BaseDialog.Description>
      )}
      {children}
    </div>
  )
}

export function DrawerBody({ className, viewportClassName, contentClassName, ...props }: DrawerBodyProps) {
  return (
    <ScrollView
      {...props}
      orientation="vertical"
      className={cn('flex-1', className)}
      viewportClassName={cn('overscroll-contain', viewportClassName)}
      contentClassName={cn('px-5 py-4', contentClassName)}
    />
  )
}

export function DrawerFooter({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div {...props} className={cn('flex shrink-0 flex-wrap justify-end gap-2 border-t border-CardStrokeColorDefault px-5 py-4', className)} />
  )
}

export function DrawerClose({ disabled, ref, ...props }: DrawerCloseProps) {
  return <BaseDialog.Close ref={ref} disabled={disabled} render={<Button {...props} />} />
}
