import { MenuBarItem, MenuBarSeparator } from '@/components/blocks/MenuBar/MenuBarItems'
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
