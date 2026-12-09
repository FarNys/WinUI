import { useId, useRef, useState, type FormEvent } from 'react'
import { Card } from '@/components/blocks/Card'
import { AddFolderIcon } from '@/components/icons/AddFolderIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { EmptyState } from '@/components/patterns/EmptyState'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  emptyStateSources,
  inboxEmptyState,
  inboxExample,
  projectEmptyState,
  projectExample,
  searchEmptyState,
  searchExample,
  searchFiles,
} from './emptyStatePageData'

const previewHeading = 'border-b border-DividerStrokeColorDefault py-3 typography-body-strong'
const focusHeading = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter'

function ProjectsPreview() {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const [creating, setCreating] = useState(false)
  const [draft, setDraft] = useState('')
  const [project, setProject] = useState('')

  function closeForm() {
    setCreating(false)
    setDraft('')
    heading.current?.focus()
  }

  function createProject(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return

    setProject(draft.trim())
    closeForm()
  }

  return (
    <Card role="region" aria-labelledby={id}>
      <Card.Title id={id} ref={heading} tabIndex={-1} className={`${previewHeading} ${focusHeading}`}>Projects</Card.Title>
      <p role="status" className="sr-only">{project && `Project created: ${project}.`}</p>
      {creating ? (
        <form onSubmit={createProject} className="space-y-3 p-4 typography-body">
          <div className="space-y-1">
            <label htmlFor={`${id}-name`} className="block typography-body-strong">Project name</label>
            <TextBox id={`${id}-name`} autoFocus required maxLength={80} value={draft} onChange={(event) => setDraft(event.currentTarget.value)} />
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="submit" variant="accent" disabled={!draft.trim()}>Create</Button>
            <Button variant="subtle" onClick={closeForm}>Cancel</Button>
          </div>
        </form>
      ) : project ? (
        <div className="flex flex-wrap items-center justify-between gap-2 p-4">
          <span className="flex min-w-0 items-center gap-2 typography-body-strong wrap-anywhere">
            <FolderIcon className="shrink-0" />{project}
          </span>
          <Button size="small" variant="subtle" onClick={() => {
            heading.current?.focus()
            setProject('')
          }}>Reset example</Button>
        </div>
      ) : (
        <EmptyState
          {...projectEmptyState}
          as="h3"
          icon={<AddFolderIcon />}
          actions={<Button variant="accent" onClick={() => setCreating(true)}>Create project</Button>}
        />
      )}
    </Card>
  )
}

function SearchPreview() {
  const id = useId()
  const search = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('budget')
  const matches = searchFiles.filter((file) => file.toLowerCase().includes(query.trim().toLowerCase()))

  function clearSearch() {
    search.current?.focus()
    setQuery('')
  }

  return (
    <Card role="region" aria-labelledby={id}>
      <Card.Title id={id} className={previewHeading}>File search</Card.Title>
      <div className="px-4 pt-4">
        <TextBox ref={search} type="search" aria-label="Search files" placeholder="Search files" value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
      </div>
      <p className="sr-only" role="status">
        {matches.length === 0 ? 'No matching files.' : `${matches.length} ${matches.length === 1 ? 'file' : 'files'} found.`}
      </p>
      {matches.length > 0 ? (
        <ul className="divide-y divide-DividerStrokeColorDefault px-4 py-2 typography-body">
          {matches.map((file) => <li key={file} className="py-2 wrap-anywhere">{file}</li>)}
        </ul>
      ) : (
        <EmptyState
          {...searchEmptyState}
          as="h3"
          icon={<SearchIcon />}
          actions={<Button onClick={clearSearch}>Clear search</Button>}
        />
      )}
    </Card>
  )
}

function InboxPreview() {
  const id = useId()
  const [showRead, setShowRead] = useState(false)

  return (
    <Card role="region" aria-labelledby={id}>
      <Card.Title id={id} className={previewHeading}>Inbox</Card.Title>
      <div id={`${id}-messages`}>
        {showRead ? (
          <ul className="px-4 py-5 typography-body">
            <li>
              <p className="typography-body-strong">Workspace updates</p>
              <p className="text-TextFillColorSecondary">Your weekly summary is ready.</p>
            </li>
          </ul>
        ) : <EmptyState {...inboxEmptyState} as="h3" icon={<CheckIcon />} />}
      </div>
      <div className="border-t border-DividerStrokeColorDefault px-4 py-2">
        <Button size="small" variant="subtle" aria-controls={`${id}-messages`} onClick={() => setShowRead(!showRead)}>
          {showRead ? 'Show unread messages' : 'Show read messages'}
        </Button>
      </div>
    </Card>
  )
}

export function EmptyStatePage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="EmptyState"
        description="Show what belongs in an empty view and give people a way forward when there’s an action they can take."
        sources={emptyStateSources}
      />
      <div className="grid items-start gap-4 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
        <div className="min-w-0 space-y-3">
          <ProjectsPreview />
          <GalleryExample summary="First-use example">{projectExample}</GalleryExample>
        </div>
        <div className="min-w-0 space-y-3">
          <SearchPreview />
          <GalleryExample summary="No-results example">{searchExample}</GalleryExample>
        </div>
        <div className="min-w-0 space-y-3">
          <InboxPreview />
          <GalleryExample summary="Caught-up example">{inboxExample}</GalleryExample>
        </div>
      </div>
    </div>
  )
}
