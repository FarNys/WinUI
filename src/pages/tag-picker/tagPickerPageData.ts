import type { TagPickerItem } from '@/components/blocks/TagPicker'

export const previewTag = { value: 'ui', label: 'UI' } satisfies TagPickerItem

export const tags = [
  { value: 'design', label: 'Design' },
  { value: 'research', label: 'Research' },
  { value: 'accessibility', label: 'Accessibility' },
  { value: 'documentation', label: 'Documentation' },
  { value: 'engineering', label: 'Engineering' },
  { value: 'feedback', label: 'Feedback' },
  { value: 'product', label: 'Product' },
  { value: 'testing', label: 'Testing' },
  previewTag,
] satisfies readonly TagPickerItem[]

export const tagPickerExample = {
  name: 'TagPicker',
  description: 'Search for and select multiple tags, or create a tag by typing a new name. Remove a tag with its dismiss button or press Backspace when the input is empty.',
  sampleTitle: 'Choose project tags',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AutoSuggestBox/AutoSuggestBoxPage.xaml',
  example: `import { useState } from 'react'
import { TagPicker, type TagPickerItem } from '@/components/blocks/TagPicker'

const tags = [
  { value: 'design', label: 'Design' },
  { value: 'research', label: 'Research' },
]

export function ProjectTags() {
  const [selected, setSelected] = useState<TagPickerItem[]>([tags[0]])

  return (
    <TagPicker.Root items={tags} value={selected} onValueChange={setSelected} creatable>
      <label htmlFor="project-tags">Project tags</label>
      <TagPicker.Input id="project-tags" placeholder="Search or create" />
      <TagPicker.Content />
    </TagPicker.Root>
  )
}`,
}
