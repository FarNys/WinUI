import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { DrawerBody, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerRoot } from './Drawer'

export type { DrawerBodyProps, DrawerCloseProps, DrawerContentProps, DrawerHeaderProps, DrawerRootProps } from './Drawer'

export const Drawer = {
  Root: DrawerRoot,
  Trigger: BaseDialog.Trigger,
  Content: DrawerContent,
  Header: DrawerHeader,
  Body: DrawerBody,
  Footer: DrawerFooter,
  Close: DrawerClose,
}
