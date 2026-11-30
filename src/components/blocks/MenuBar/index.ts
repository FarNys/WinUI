import { Menu } from '@base-ui/react/menu'
import { MenuBarContent } from './MenuBarContent'
import { MenuBarGroupLabel, MenuBarItem, MenuBarSeparator, MenuBarSubTrigger } from './MenuBarItems'
import { MenuBarRoot, MenuBarTrigger } from './MenuBarRoot'

export type { MenuBarContentProps } from './MenuBarContent'
export type { MenuBarGroupLabelProps, MenuBarItemProps, MenuBarSeparatorProps, MenuBarSubTriggerProps } from './MenuBarItems'
export type { MenuBarRootProps, MenuBarTriggerProps } from './MenuBarRoot'

export const MenuBar = {
  Root: MenuBarRoot,
  Menu: Menu.Root,
  Trigger: MenuBarTrigger,
  Content: MenuBarContent,
  Item: MenuBarItem,
  Group: Menu.Group,
  GroupLabel: MenuBarGroupLabel,
  Separator: MenuBarSeparator,
  Sub: Menu.SubmenuRoot,
  SubTrigger: MenuBarSubTrigger,
}
