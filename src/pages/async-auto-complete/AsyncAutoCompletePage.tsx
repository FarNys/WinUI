import { useEffect, useState } from 'react'
import { AsyncAutoComplete, type AutoCompleteItem } from '@/components/blocks/AsyncAutoComplete'
import { frameworks } from '@/pages/auto-complete/autoCompletePageData'
import { TextFieldGalleryLayout } from '@/pages/text-field/TextFieldGalleryLayout'
import { asyncAutoCompleteExample } from './asyncAutoCompletePageData'

const emptyOptions: readonly AutoCompleteItem[] = []

export function AsyncAutoCompletePage() {
  const [query, setQuery] = useState('')
  const [options, setOptions] = useState<AutoCompleteItem[] | null>(null)

  useEffect(() => {
    if (!query) return

    // Simulate a service response so the gallery can demonstrate loading offline.
    const timer = window.setTimeout(() => {
      const search = query.toLowerCase()
      setOptions(frameworks.filter(({ label }) => label.toLowerCase().includes(search)))
    }, 500)

    return () => window.clearTimeout(timer)
  }, [query])

  function updateQuery(nextQuery: string) {
    setQuery(nextQuery)
    setOptions(null)
  }

  return (
    <TextFieldGalleryLayout
      {...asyncAutoCompleteExample}
      name={<span className="wrap-anywhere max-sm:typography-title">{asyncAutoCompleteExample.name}</span>}
      sample={(
        <div className="space-y-2">
          <AsyncAutoComplete.Root options={options ?? emptyOptions} isPending={Boolean(query) && options === null} onQueryChange={updateQuery}>
            <label htmlFor="framework-search" className="block typography-body">Framework</label>
            <AsyncAutoComplete.Input id="framework-search" placeholder="Type to search" />
            <AsyncAutoComplete.Content />
          </AsyncAutoComplete.Root>
        </div>
      )}
    />
  )
}
