import { AutoComplete } from '../../components/winui/blocks/AutoComplete'
import { TextFieldComparisons, TextFieldGalleryLayout } from '../text-field/TextFieldGalleryLayout'
import { autoCompleteExample, frameworks } from './autoCompletePageData'

export function AutoCompletePage() {
  return (
    <TextFieldGalleryLayout
      {...autoCompleteExample}
      sample={(
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="min-w-0 space-y-2">
            <AutoComplete.Root items={frameworks}>
              <label htmlFor="framework" className="block typography-body">Framework</label>
              <AutoComplete.Input id="framework" placeholder="Type to search" />
              <AutoComplete.Content />
            </AutoComplete.Root>
          </div>
          <div className="min-w-0 space-y-2">
            <AutoComplete.Root items={frameworks} defaultValue={frameworks[0]}>
              <label htmlFor="preselected-framework" className="block typography-body">Framework with a default selection</label>
              <AutoComplete.Input id="preselected-framework" placeholder="Type to search" />
              <AutoComplete.Content />
            </AutoComplete.Root>
          </div>
        </div>
      )}
    >
      <TextFieldComparisons renderField={({ disabled, ...props }) => (
        <AutoComplete.Root items={frameworks} disabled={disabled}>
          <AutoComplete.Input {...props} placeholder="Type to search" />
          <AutoComplete.Content />
        </AutoComplete.Root>
      )} />
    </TextFieldGalleryLayout>
  )
}
