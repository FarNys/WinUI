import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cn } from 'cn'
import type { ComponentPropsWithRef, ReactNode } from 'react'
import { DialogAction, DialogPopup, type DialogPopupProps } from '@/components/blocks/Dialog/DialogPopup'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { ScrollView, type ScrollViewProps } from '@/components/primitives/ScrollView'

export type DialogRootProps<Payload = unknown> = Omit<BaseDialog.Root.Props<Payload>, 'modal'>

export function DialogRoot<Payload>(props: DialogRootProps<Payload>) {
  return <BaseDialog.Root {...props} modal />
}

export type DialogContentProps = DialogPopupProps

export function DialogContent(props: DialogContentProps) {
  return <DialogPopup {...props} layout="dialog" />
}

export type DialogBodyProps = Omit<ScrollViewProps, 'orientation' | 'title'> & {
  title: ReactNode
  description?: ReactNode
  closeLabel?: string
  closeDisabled?: boolean
}

export function DialogBody({
  title, description, children, closeLabel = 'Close dialog', closeDisabled,
  className, viewportClassName, contentClassName, ...props
}: DialogBodyProps) {
  return (
    <ScrollView
      {...props}
      orientation="vertical"
      className={cn('bg-LayerFillColorAlt', className)}
      viewportClassName={cn('overscroll-contain', viewportClassName)}
      contentClassName={cn('space-y-3 p-6', contentClassName)}
    >
      <div className="flex items-start justify-between gap-3">
        <BaseDialog.Title className="typography-subtitle wrap-anywhere">{title}</BaseDialog.Title>
        <DialogAction className="-me-2 shrink-0" variant="subtle" size="small" icon={<DismissIcon />} aria-label={closeLabel} disabled={closeDisabled} />
      </div>
      {description != null && (
        <BaseDialog.Description className="typography-body wrap-anywhere">{description}</BaseDialog.Description>
      )}
      {children}
    </ScrollView>
  )
}

export function DialogFooter({ className, ...props }: ComponentPropsWithRef<'div'>) {
  return (
    <div
      {...props}
      className={cn('flex shrink-0 flex-wrap justify-end gap-2 border-t border-CardStrokeColorDefault p-6 [&>*]:flex-[1_1_7rem] forced-colors:border-SystemColorWindowTextColor', className)}
    />
  )
}
