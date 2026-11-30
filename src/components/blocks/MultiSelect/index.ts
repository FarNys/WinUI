import { Select } from '@/components/blocks/Select'
import { MultiSelectItem, MultiSelectRoot, MultiSelectTrigger } from './MultiSelect'

export type { MultiSelectRootProps, MultiSelectTriggerProps } from './MultiSelect'

export const MultiSelect = {
  Root: MultiSelectRoot,
  Label: Select.Label,
  Trigger: MultiSelectTrigger,
  Content: Select.Content,
  Item: MultiSelectItem,
}
