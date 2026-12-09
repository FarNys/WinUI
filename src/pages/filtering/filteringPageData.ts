import type { BadgeProps } from '@/components/primitives/Badge'

export const resourceTypes = ['Guide', 'Template', 'Report'] as const
export const resourceTeams = ['Design', 'Engineering', 'Operations'] as const

type Resource = {
  id: string
  name: string
  type: typeof resourceTypes[number]
  team: typeof resourceTeams[number]
}

export const resources: readonly Resource[] = [
  { id: 'release-notes', name: 'Release notes', type: 'Report', team: 'Engineering' },
  { id: 'design-handbook', name: 'Design handbook', type: 'Guide', team: 'Design' },
  { id: 'project-brief', name: 'Project brief', type: 'Template', team: 'Design' },
  { id: 'incident-review', name: 'Incident review', type: 'Report', team: 'Operations' },
  { id: 'release-checklist', name: 'Release checklist', type: 'Template', team: 'Engineering' },
  { id: 'onboarding-guide', name: 'Onboarding guide', type: 'Guide', team: 'Operations' },
]

export const taskStatuses = ['To do', 'In progress', 'Done'] as const
export type TaskStatus = typeof taskStatuses[number]

export const statusColors = {
  'To do': 'informative',
  'In progress': 'brand',
  'Done': 'success',
} satisfies Record<TaskStatus, BadgeProps['color']>

export const tasks: readonly { id: string; name: string; team: string; status: TaskStatus }[] = [
  { id: 'copy', name: 'Write onboarding copy', team: 'Content', status: 'In progress' },
  { id: 'links', name: 'Review navigation links', team: 'Design', status: 'Done' },
  { id: 'empty', name: 'Design empty states', team: 'Design', status: 'To do' },
  { id: 'keyboard', name: 'Test keyboard shortcuts', team: 'Engineering', status: 'In progress' },
  { id: 'tokens', name: 'Update theme tokens', team: 'Engineering', status: 'Done' },
  { id: 'notes', name: 'Publish release notes', team: 'Content', status: 'To do' },
]

export const filteringSources = [
  { label: 'WinUI · Filtering collections', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/listview-filtering' },
  { label: 'WinUI Gallery · ListView sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/ListView/ListViewPage.xaml' },
]

export const textFilterExample = `const [query, setQuery] = useState('')
const term = query.trim().toLowerCase()
const results = resources.filter(({ name }) => name.toLowerCase().includes(term))

<TextBox
  aria-label="Filter documents by name"
  type="search"
  placeholder="Filter by name"
  value={query}
  onChange={(event) => setQuery(event.currentTarget.value)}
/>`

export const statusFilterExample = `const [status, setStatus] = useState<TaskStatus | 'All'>('All')
const results = tasks.filter((task) => status === 'All' || task.status === status)

<div role="group" aria-label="Task status">
  {(['All', ...taskStatuses] as const).map((option) => (
    <Button
      key={option}
      variant={status === option ? 'accent' : 'standard'}
      aria-pressed={status === option}
      onClick={() => setStatus(option)}
    >
      {option}
    </Button>
  ))}
</div>`

export const facetFilterExample = `type Filters = {
  types: readonly typeof resourceTypes[number][]
  teams: readonly typeof resourceTeams[number][]
}

const [applied, setApplied] = useState<Filters>({ types: [], teams: [] })
const [draft, setDraft] = useState(applied)

const results = resources.filter(({ type, team }) =>
  (!applied.types.length || applied.types.includes(type)) &&
  (!applied.teams.length || applied.teams.includes(team)),
)

// Copy the applied filters on open. The checkboxes edit only the draft.
<Popover.Root onOpenChange={(open) => { if (open) setDraft(applied) }}>
  <Popover.Trigger render={<Button />}>Filters</Popover.Trigger>
  <Popover.Content>
    <Popover.Title>Filter resources</Popover.Title>
    <FilterOptions
      label="Type"
      options={resourceTypes}
      selected={draft.types}
      onChange={(types) => setDraft((current) => ({ ...current, types }))}
    />
    <FilterOptions
      label="Team"
      options={resourceTeams}
      selected={draft.teams}
      onChange={(teams) => setDraft((current) => ({ ...current, teams }))}
    />
    <Popover.Close render={<Button />}>Cancel</Popover.Close>
    <Popover.Close
      render={<Button variant="accent" />}
      onClick={() => setApplied(draft)}
    >
      Apply filters
    </Popover.Close>
  </Popover.Content>
</Popover.Root>`
