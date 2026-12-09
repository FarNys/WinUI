import type { EmptyStateProps } from '@/components/patterns/EmptyState'

export const emptyStateSources = [
  { label: 'Fluent onboarding guidance', href: 'https://fluent2.microsoft.design/onboarding' },
  { label: 'Microsoft empty state examples', href: 'https://microsoft.github.io/coreai-design-system/templates/EmptyState/' },
]

export const projectEmptyState = {
  title: 'No projects yet',
  description: 'Create a project to keep related files and tasks together.',
} satisfies EmptyStateProps

export const searchEmptyState = {
  title: 'No matching files',
  description: 'Try a different file name or clear the search to see all files.',
} satisfies EmptyStateProps

export const inboxEmptyState = {
  title: 'You’re all caught up',
  description: 'New messages will appear here as they arrive.',
  layout: 'inline',
} satisfies EmptyStateProps

export const searchFiles = ['Design brief.docx', 'Launch checklist.xlsx', 'Research notes.md']

export const projectExample = `import { AddFolderIcon } from '@/components/icons/AddFolderIcon'
import { EmptyState } from '@/components/patterns/EmptyState'
import { Button } from '@/components/primitives/Button'

export function ProjectsEmpty({ onCreate }: { onCreate: () => void }) {
  return (
    <EmptyState
      title="${projectEmptyState.title}"
      description="${projectEmptyState.description}"
      icon={<AddFolderIcon />}
      actions={<Button variant="accent" onClick={onCreate}>Create project</Button>}
    />
  )
}`

export const searchExample = `import { SearchIcon } from '@/components/icons/SearchIcon'
import { EmptyState } from '@/components/patterns/EmptyState'
import { Button } from '@/components/primitives/Button'

export function SearchEmpty({ onClear }: { onClear: () => void }) {
  return (
    <EmptyState
      title="${searchEmptyState.title}"
      description="${searchEmptyState.description}"
      icon={<SearchIcon />}
      actions={<Button onClick={onClear}>Clear search</Button>}
    />
  )
}`

export const inboxExample = `import { CheckIcon } from '@/components/icons/CheckIcon'
import { EmptyState } from '@/components/patterns/EmptyState'

<EmptyState
  layout="inline"
  title="${inboxEmptyState.title}"
  description="${inboxEmptyState.description}"
  icon={<CheckIcon />}
/>`
