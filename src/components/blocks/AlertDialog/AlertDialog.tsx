import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { cn } from 'cn'
import type { ComponentPropsWithRef } from 'react'
import { DialogPopup, type DialogPopupProps } from '@/components/blocks/Dialog/DialogPopup'
import { ScrollView, type ScrollViewProps } from '@/components/primitives/ScrollView'

export type AlertDialogContentProps = DialogPopupProps

export function AlertDialogContent(props: AlertDialogContentProps) {
  return <DialogPopup {...props} layout="alert" />
}

export function AlertDialogBody({ className, viewportClassName, contentClassName, ...props }: Omit<ScrollViewProps, 'orientation'>) {
  return (
    <ScrollView
      {...props}
      orientation="vertical"
      className={cn('bg-LayerFillColorAlt', className)}
      viewportClassName={cn('overscroll-contain', viewportClassName)}
      contentClassName={cn('flex flex-col items-center gap-3 p-6', contentClassName)}
    />
  )
}

export function AlertDialogIcon({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div
      {...props}
      className={cn('flex size-12 shrink-0 items-center justify-center [&>svg]:size-8', className)}
      aria-hidden="true"
    />
  )
}

export function AlertDialogTitle({ className, ...props }: ComponentPropsWithRef<'h2'>) {
  return <BaseAlertDialog.Title {...props} className={cn('typography-subtitle wrap-anywhere', className)} />
}

export function AlertDialogDescription({ className, ...props }: ComponentPropsWithRef<'p'>) {
  return (
    <BaseAlertDialog.Description {...props} className={cn('typography-body wrap-anywhere text-TextFillColorSecondary', className)} />
  )
}

export function AlertDialogFooter({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div
      {...props}
      className={cn('flex shrink-0 flex-wrap justify-center gap-2 bg-LayerFillColorAlt px-6 pb-6 [&>*]:min-w-24', className)}
    />
  )
}

export type AlertDialogRootProps<Payload = unknown> = BaseAlertDialog.Root.Props<Payload>
