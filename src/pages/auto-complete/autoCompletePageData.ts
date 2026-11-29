import type { AutoCompleteItem } from '../../components/winui/blocks/AutoComplete'

export const frameworks = [
  { value: 'react', label: 'react' },
  { value: 'next', label: 'next' },
  { value: 'vue', label: 'vue' },
] satisfies readonly AutoCompleteItem[]

export const autoCompleteExample = {
  name: 'AutoComplete',
  description: 'Focus an empty field to see all options, or type to filter the list. Leaving the field restores the last selection. Clearing the text also clears the selection.',
  sampleTitle: 'Choose a framework',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AutoSuggestBox/AutoSuggestBoxPage.xaml',
  example: `import { AutoComplete } from './components/winui/blocks/AutoComplete'

const frameworks = [
  { value: 'react', label: 'react' },
  { value: 'next', label: 'next' },
  { value: 'vue', label: 'vue' },
]

<AutoComplete.Root items={frameworks} defaultValue={frameworks[0]}>
  <label htmlFor="framework">Framework</label>
  <AutoComplete.Input id="framework" placeholder="Type to search" />
  <AutoComplete.Content />
</AutoComplete.Root>`,
}
