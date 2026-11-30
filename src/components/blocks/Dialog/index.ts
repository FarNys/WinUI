import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { DialogBody, DialogContent, DialogFooter, DialogRoot } from './Dialog'
import { DialogAction } from './DialogPopup'

export { DialogFooter, type DialogBodyProps, type DialogContentProps, type DialogRootProps } from './Dialog'
export { DialogAction, type DialogActionProps } from './DialogPopup'

export const Dialog = {
  Root: DialogRoot,
  Trigger: BaseDialog.Trigger,
  Content: DialogContent,
  Body: DialogBody,
  Footer: DialogFooter,
  Action: DialogAction,
}
