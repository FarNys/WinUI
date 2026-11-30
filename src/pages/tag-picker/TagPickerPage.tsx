import { useState } from 'react'
import { TagPicker, type TagPickerItem } from '@/components/blocks/TagPicker'
import { TextFieldComparisons, TextFieldGalleryLayout } from '@/pages/text-field/TextFieldGalleryLayout'
import { previewTag, tagPickerExample, tags } from './tagPickerPageData'

export function TagPickerPage() {
  const [selected, setSelected] = useState<TagPickerItem[]>([tags[0]])

  return (
    <TextFieldGalleryLayout
      {...tagPickerExample}
      sample={(
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <TagPicker.Root items={tags} value={selected} onValueChange={setSelected}>
              <label htmlFor="project-tags" className="block typography-body">Project tags</label>
              <TagPicker.Input id="project-tags" placeholder="Search or create" className="w-full" />
              <TagPicker.Content />
            </TagPicker.Root>
          </div>
          <div className="min-w-0 space-y-2">
            <TagPicker.Root items={tags} creatable={false}>
              <label htmlFor="existing-tags" className="block typography-body">Existing tags only</label>
              <TagPicker.Input id="existing-tags" placeholder="Search tags" className="w-full" />
              <TagPicker.Content />
            </TagPicker.Root>
          </div>
        </div>
      )}
    >
      <TextFieldComparisons renderField={({ disabled, ...props }) => (
        <TagPicker.Root items={tags} defaultValue={[previewTag]} disabled={disabled}>
          <TagPicker.Input {...props} />
          <TagPicker.Content />
        </TagPicker.Root>
      )} />
    </TextFieldGalleryLayout>
  )
}
