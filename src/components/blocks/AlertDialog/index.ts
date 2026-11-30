import { AlertDialog as BaseAlertDialog } from '@base-ui/react/alert-dialog'
import { DialogAction } from '@/components/blocks/Dialog/DialogPopup'
import { AlertDialogBody, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogIcon, AlertDialogTitle } from './AlertDialog'

export type { AlertDialogContentProps, AlertDialogRootProps } from './AlertDialog'

export const AlertDialog = {
  Root: BaseAlertDialog.Root,
  Trigger: BaseAlertDialog.Trigger,
  Content: AlertDialogContent,
  Body: AlertDialogBody,
  Icon: AlertDialogIcon,
  Title: AlertDialogTitle,
  Description: AlertDialogDescription,
  Footer: AlertDialogFooter,
  Action: DialogAction,
}
