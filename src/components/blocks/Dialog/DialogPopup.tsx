import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { PopupMotion } from '@/components/blocks/PopupMotion'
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

export type DialogPopupProps = Omit<ComponentPropsWithRef<typeof BaseDialog.Popup>, 'className' | 'render' | 'title' | 'role' | 'aria-modal'> & {
  className?: string
  backdropClassName?: string
}

export function DialogPopup({ className, backdropClassName, layout, ...props }: DialogPopupProps & {
  layout: 'dialog' | 'alert'
}) {
  return (
    <BaseDialog.Portal>
      <BaseDialog.Backdrop
        className={cn(
          'fixed inset-0 z-50 bg-SmokeFillColorDefault backdrop-blur-xs data-starting-style:opacity-0 data-ending-style:opacity-0 motion-safe:transition-opacity motion-safe:duration-[83ms] motion-safe:ease-linear',
          backdropClassName,
        )}
      />
      <BaseDialog.Viewport className="pointer-events-none fixed inset-0 z-50 grid place-items-center p-4">
        <BaseDialog.Popup
          {...props}
          aria-modal="true"
          className={cn(popupStyles({ layout }), className)}
          render={(elementProps, { open }) => (
            <PopupMotion elementProps={elementProps} open={open} />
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
