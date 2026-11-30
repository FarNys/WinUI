import { ContextMenu as BaseContextMenu } from '@base-ui/react/context-menu'
import {
  ContextMenuCheckboxItem,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuRadioItem,
  ContextMenuSeparator,
  ContextMenuSubTrigger,
  ContextMenuTrigger,
} from './ContextMenu'

export type {
  ContextMenuCheckboxItemProps,
  ContextMenuContentProps,
  ContextMenuItemProps,
  ContextMenuRadioItemProps,
  ContextMenuRootProps,
  ContextMenuSubTriggerProps,
  ContextMenuTriggerProps,
} from './ContextMenu'

export const ContextMenu = {
  Root: BaseContextMenu.Root,
  Trigger: ContextMenuTrigger,
  Content: ContextMenuContent,
  Item: ContextMenuItem,
  Separator: ContextMenuSeparator,
  Group: BaseContextMenu.Group,
  Sub: BaseContextMenu.SubmenuRoot,
  SubTrigger: ContextMenuSubTrigger,
  CheckboxItem: ContextMenuCheckboxItem,
  RadioGroup: BaseContextMenu.RadioGroup,
  RadioItem: ContextMenuRadioItem,
}
