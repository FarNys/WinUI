import { ButtonMenuRoot } from '@/components/blocks/ButtonMenuRoot'
import { MenuBarContent } from '@/components/blocks/MenuBar/MenuBarContent'
import { MenuBarItem, MenuBarSeparator } from '@/components/blocks/MenuBar/MenuBarItems'
import { DropDownButtonTrigger } from './DropDownButton'

export type { DropDownButtonTriggerProps } from './DropDownButton'

export const DropDownButton = {
  Root: ButtonMenuRoot,
  Trigger: DropDownButtonTrigger,
  Content: MenuBarContent,
  Item: MenuBarItem,
  Separator: MenuBarSeparator,
}
