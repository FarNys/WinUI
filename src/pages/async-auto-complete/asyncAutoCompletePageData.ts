export const asyncAutoCompleteExample = {
  name: 'AsyncAutoComplete',
  description: 'Load suggestions from an external search. Try “re” to find react or “zz” to see the empty state.',
  sampleTitle: 'Search frameworks',
  source: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AutoSuggestBox/AutoSuggestBoxPage.xaml',
  example: `import { AsyncAutoComplete } from './components/winui/blocks/AsyncAutoComplete'

<AsyncAutoComplete.Root
  options={options}
  isPending={isPending}
  onQueryChange={setQuery}
>
  <label htmlFor="framework-search">Framework</label>
  <AsyncAutoComplete.Input id="framework-search" placeholder="Type to search" />
  <AsyncAutoComplete.Content />
</AsyncAutoComplete.Root>`,
}
