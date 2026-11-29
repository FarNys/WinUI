import { MenuBarItem, MenuBarSeparator } from '../MenuBar/MenuBarItems'
import { SplitButtonContent, SplitButtonPrimary, SplitButtonRoot, SplitButtonTrigger } from './SplitButton'

export type { SplitButtonPrimaryProps, SplitButtonRootProps, SplitButtonTriggerProps } from './SplitButton'

export const SplitButton = {
  Root: SplitButtonRoot,
  Primary: SplitButtonPrimary,
  Trigger: SplitButtonTrigger,
  Content: SplitButtonContent,
  Item: MenuBarItem,
  Separator: MenuBarSeparator,
}
