import { motion, useReducedMotion } from 'motion/react'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { AttachIcon } from '@/components/icons/AttachIcon'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'
import { ScrollView } from '@/components/primitives/ScrollView'
import { TextBox } from '@/components/primitives/TextBox'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  facetFilterExample, filteringSources, resources, resourceTeams, resourceTypes,
  statusColors, statusFilterExample, tasks, taskStatuses, textFilterExample, type TaskStatus,
} from './filteringPageData'

function FilterPreview<Item extends { id: string }>({
  title, items, total, unit, controls, emptyHint, renderItem,
}: {
  title: string
  items: readonly Item[]
  total: number
  unit: string
  controls: ReactNode
  emptyHint?: string
  renderItem: (item: Item) => ReactNode
}) {
  const titleId = useId()
  const viewportRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()
  const visibleIds = items.map(({ id }) => id).join(',')

  useLayoutEffect(() => {
    viewportRef.current?.scrollTo({ top: 0 })
  }, [visibleIds])

  return (
    <div className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <div className="space-y-3 border-b border-DividerStrokeColorDefault p-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 id={titleId} className="typography-body-strong">{title}</h3>
          <p role="status" className="typography-caption tabular-nums text-TextFillColorSecondary">
            {items.length} of {total} {unit}
          </p>
        </div>
        {controls}
      </div>
      <ScrollView
        ref={viewportRef}
        orientation="vertical"
        aria-labelledby={titleId}
        className="h-56 rounded-b-lg"
        contentClassName="min-h-full"
      >
        {items.length ? (
          <ul className="divide-y divide-DividerStrokeColorDefault px-4">
            {items.map((item) => (
              <motion.li
                key={item.id}
                className="flex min-h-13 items-center gap-3 py-2"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ type: 'tween', duration: 0.083, ease: 'linear' }}
              >
                {renderItem(item)}
              </motion.li>
            ))}
          </ul>
        ) : (
          <div className="grid min-h-56 place-content-center justify-items-center gap-2 p-4 text-center">
            <SearchIcon aria-hidden="true" className="size-6 text-TextFillColorSecondary" />
            <p className="typography-body-strong">No matching {unit}</p>
            <p className="typography-caption text-TextFillColorSecondary">{emptyHint}</p>
          </div>
        )}
      </ScrollView>
    </div>
  )
}

function ResourceRow({ name, type, team }: typeof resources[number]) {
  return (
    <>
      <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-sm bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary">
        <AttachIcon className="size-4" />
      </span>
      <div className="min-w-0 flex-1 wrap-anywhere">
        <p className="typography-body">{name}</p>
        <p className="typography-caption text-TextFillColorSecondary">{team}</p>
      </div>
      <Badge size="xsmall" color="informative" variant="tint">{type}</Badge>
    </>
  )
}

function TextFilter() {
  const [query, setQuery] = useState('')
  const term = query.trim().toLowerCase()
  const items = resources.filter(({ name }) => name.toLowerCase().includes(term))

  return (
    <FilterPreview
      title="Project documents"
      items={items}
      total={resources.length}
      unit="documents"
      emptyHint="Try a different name or clear the search."
      controls={(
        <TextBox
          aria-label="Filter documents by name"
          clearLabel="Clear search"
          type="search"
          placeholder="Filter by name"
          value={query}
          onChange={(event) => setQuery(event.currentTarget.value)}
        />
      )}
      renderItem={(item) => <ResourceRow {...item} />}
    />
  )
}

function StatusFilter() {
  const [status, setStatus] = useState<TaskStatus | 'All'>('All')
  const items = tasks.filter((task) => status === 'All' || task.status === status)

  return (
    <FilterPreview
      title="Project tasks"
      items={items}
      total={tasks.length}
      unit="tasks"
      controls={(
        <div role="group" aria-label="Task status" className="flex flex-wrap gap-1">
          {(['All', ...taskStatuses] as const).map((option) => (
            <Button
              key={option}
              className="rounded-full"
              variant={status === option ? 'accent' : 'standard'}
              aria-pressed={status === option}
              onClick={() => setStatus(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      )}
      renderItem={({ name, team, status: itemStatus }) => (
        <>
          <div className="min-w-0 flex-1 wrap-anywhere">
            <p className="typography-body">{name}</p>
            <p className="typography-caption text-TextFillColorSecondary">{team}</p>
          </div>
          <Badge size="xsmall" color={statusColors[itemStatus]} variant="tint">{itemStatus}</Badge>
        </>
      )}
    />
  )
}

type Filters = {
  types: readonly typeof resourceTypes[number][]
  teams: readonly typeof resourceTeams[number][]
}

const emptyFilters: Filters = { types: [], teams: [] }

function FilterOptions<Option extends string>({
  label, options, selected, onChange,
}: {
  label: string
  options: readonly Option[]
  selected: readonly Option[]
  onChange: (selected: Option[]) => void
}) {
  return (
    <fieldset className="min-w-0">
      <legend className="mb-1 typography-body-strong">{label}</legend>
      <div className="grid gap-1">
        {options.map((option) => (
          <Checkbox
            key={option}
            size="small"
            checked={selected.includes(option)}
            onCheckedChange={(checked) => onChange(
              checked === true ? [...selected, option] : selected.filter((item) => item !== option),
            )}
          >
            {option}
          </Checkbox>
        ))}
      </div>
    </fieldset>
  )
}

function FacetFilter() {
  const [applied, setApplied] = useState(emptyFilters)
  const [draft, setDraft] = useState(applied)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const activeFilters = [...applied.types, ...applied.teams]
  const items = resources.filter(({ type, team }) =>
    (!applied.types.length || applied.types.includes(type)) &&
    (!applied.teams.length || applied.teams.includes(team)),
  )

  function removeFilter(value: string) {
    setApplied((current) => ({
      types: current.types.filter((type) => type !== value),
      teams: current.teams.filter((team) => team !== value),
    }))
    triggerRef.current?.focus()
  }

  return (
    <FilterPreview
      title="Resource library"
      items={items}
      total={resources.length}
      unit="resources"
      emptyHint="Remove a filter to broaden the results."
      controls={(
        <div className="flex flex-wrap items-center gap-2">
          <Popover.Root onOpenChange={(open) => { if (open) setDraft(applied) }}>
            <Popover.Trigger
              ref={triggerRef}
              render={<Button endIcon={<ChevronDownIcon />} />}
            >
              {activeFilters.length ? `Filters (${activeFilters.length})` : 'Filters'}
            </Popover.Trigger>
            <Popover.Content>
              <div className="space-y-4">
                <Popover.Title>Filter resources</Popover.Title>
                <div className="grid grid-cols-2 gap-3">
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
                </div>
                <div className="flex flex-wrap justify-end gap-2">
                  <Popover.Close render={<Button variant="subtle" />}>Cancel</Popover.Close>
                  <Popover.Close render={<Button variant="accent" />} onClick={() => setApplied(draft)}>
                    Apply filters
                  </Popover.Close>
                </div>
              </div>
            </Popover.Content>
          </Popover.Root>
          {activeFilters.length > 0 && (
            <div role="group" aria-label="Applied filters" className="flex flex-wrap items-center gap-1">
              {activeFilters.map((filter) => (
                <Button
                  key={filter}
                  aria-label={`Remove ${filter} filter`}
                  className="rounded-none text-xs"
                  size="small"
                  endIcon={<DismissIcon />}
                  onClick={() => removeFilter(filter)}
                >
                  {filter}
                </Button>
              ))}
              <Button
                variant="subtle"
                size="small"
                onClick={() => {
                  setApplied(emptyFilters)
                  triggerRef.current?.focus()
                }}
              >
                Clear all
              </Button>
            </div>
          )}
        </div>
      )}
      renderItem={(item) => <ResourceRow {...item} />}
    />
  )
}

export function FilteringPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Filtering"
        description="Narrow a collection by entering text, choosing a status, or combining multiple criteria."
        sources={filteringSources}
      />
      <div className="grid grid-cols-1 items-start gap-x-4 gap-y-8 @min-[46rem]:grid-cols-2">
        <section className="min-w-0 space-y-3">
          <h2 className="typography-subtitle">Live text filter</h2>
          <TextFilter />
          <GalleryExample>{textFilterExample}</GalleryExample>
        </section>
        <section className="min-w-0 space-y-3">
          <h2 className="typography-subtitle">Quick status filter</h2>
          <StatusFilter />
          <GalleryExample>{statusFilterExample}</GalleryExample>
        </section>
        <section className="col-span-full min-w-0 space-y-3">
          <h2 className="typography-subtitle">Multiple criteria</h2>
          <FacetFilter />
          <GalleryExample>{facetFilterExample}</GalleryExample>
        </section>
      </div>
    </div>
  )
}
