import { ButtonMenuRoot } from '../ButtonMenuRoot'
import { MenuBarContent } from '../MenuBar/MenuBarContent'
import { MenuBarItem, MenuBarSeparator } from '../MenuBar/MenuBarItems'
import { DropDownButtonTrigger } from './DropDownButton'

export type { DropDownButtonTriggerProps } from './DropDownButton'

export const DropDownButton = {
  Root: ButtonMenuRoot,
  Trigger: DropDownButtonTrigger,
  Content: MenuBarContent,
  Item: MenuBarItem,
  Separator: MenuBarSeparator,
}
