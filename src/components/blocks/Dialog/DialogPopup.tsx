import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion, type HTMLMotionProps } from 'motion/react'
import type { ComponentPropsWithRef } from 'react'
import { Button, type ButtonProps } from '@/components/primitives/Button'

const popupStyles = cva(
  'pointer-events-auto flex max-h-[calc(100dvh-2rem)] w-full flex-col overflow-clip rounded-lg border border-SurfaceStrokeColorDefault bg-SolidBackgroundFillColorBase text-TextFillColorPrimary shadow-xl outline-none data-closed:pointer-events-none forced-colors:border-SystemColorWindowTextColor',
  {
    variants: {
      layout: {
        dialog: 'max-w-[548px]',
        alert: 'max-w-100 text-center',
      },
    },
  },
)

const popupTransition = {
  scale: { type: 'tween', duration: 0.167, ease: [0, 0, 0, 1] },
  opacity: { type: 'tween', duration: 0.083, ease: 'linear' },
} satisfies HTMLMotionProps<'div'>['transition']

export type DialogPopupProps = Omit<ComponentPropsWithRef<typeof BaseDialog.Popup>, 'className' | 'render' | 'title' | 'role' | 'aria-modal'> & {
  className?: string
}

export function DialogPopup({ className, layout, ...props }: DialogPopupProps & {
  layout: 'dialog' | 'alert'
}) {
  const reduceMotion = useReducedMotion()

  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        className="fixed inset-0 z-50 bg-SmokeFillColorDefault backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-[83ms] motion-safe:ease-linear"
      />
      <BaseDialog.Viewport className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
        <BaseDialog.Popup
          {...props}
          aria-modal="true"
          className={cn(popupStyles({ layout }), className)}
          render={(popupProps, { open }) => (
            <motion.div
              {...popupProps as HTMLMotionProps<'div'>}
              initial={!reduceMotion && open ? { opacity: 0, scale: 0.96 } : false}
              animate={{ opacity: open ? 1 : 0, scale: open || reduceMotion ? 1 : 0.96 }}
              transition={reduceMotion ? { duration: 0 } : popupTransition}
            />
          )}
        />
      </BaseDialog.Viewport>
    </BaseDialog.Portal>
  )
}

export type DialogActionProps = ButtonProps & { type?: never }

export function DialogAction({ disabled, ref, ...props }: DialogActionProps) {
  return <BaseDialog.Close ref={ref} disabled={disabled} render={<Button {...props} />} />
}
