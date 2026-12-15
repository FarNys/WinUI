import { cva, type VariantProps } from 'class-variance-authority'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, useState, type ComponentType } from 'react'
import { Link } from '@/components/navigation'
import { Card } from '@/components/blocks/Card'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { EmptyState } from '@/components/patterns/EmptyState'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { TextBox } from '@/components/primitives/TextBox'

const groupStyles = cva('grid items-start gap-4 p-4', {
  variants: {
    layout: {
      list: 'grid-cols-1',
      columns: 'grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))]',
    },
  },
  defaultVariants: { layout: 'list' },
})

export type SearchResult = {
  title: string
  description: string
  to: string
  keywords?: readonly string[]
}

export type SearchResultGroup = {
  label: string
  icon?: ComponentType<{ className?: string }>
  items: readonly SearchResult[]
}

type SearchResultsProps = VariantProps<typeof groupStyles> & {
  label: string
  groups: readonly SearchResultGroup[]
  initialQuery?: string
  initialType?: string
}

function searchTerms(text: string) {
  return text.normalize('NFKC').toLowerCase().match(/[\p{L}\p{M}\p{N}]+/gu) ?? []
}

function matchesTerms(item: SearchResult, terms: readonly string[]) {
  const words = searchTerms([item.title, item.description, ...(item.keywords ?? [])].join(' '))
  return terms.every((term) => words.some((word) => word.includes(term)))
}

function isOneEditAway(term: string, word: string) {
  if (term === word || Math.abs(term.length - word.length) > 1) return false

  let index = 0
  while (term[index] === word[index]) index++

  if (term.length > word.length) return term.slice(index + 1) === word.slice(index)
  if (word.length > term.length) return word.slice(index + 1) === term.slice(index)
  if (term.slice(index + 1) === word.slice(index + 1)) return true

  return term[index] === word[index + 1]
    && term[index + 1] === word[index]
    && term.slice(index + 2) === word.slice(index + 2)
}

function findCorrection(terms: readonly string[], items: readonly SearchResult[]) {
  const vocabulary = new Set(items.flatMap(({ title, keywords }) => searchTerms([title, ...(keywords ?? [])].join(' '))))

  for (const [index, term] of terms.entries()) {
    if (term.length < 3) continue

    for (const word of vocabulary) {
      if (!isOneEditAway(term, word)) continue

      const corrected = terms.with(index, word)
      if (items.some((item) => matchesTerms(item, corrected))) return corrected.join(' ')
    }
  }
}

export function SearchResults({ label, groups, initialQuery = '', initialType, layout }: SearchResultsProps) {
  const id = useId()
  const [draft, setDraft] = useState(initialQuery)
  const [query, setQuery] = useState(initialQuery.trim())
  const [selectedType, setSelectedType] = useState(initialType)
  const inputRef = useRef<HTMLInputElement>(null)
  const allTypesRef = useRef<HTMLButtonElement>(null)
  const viewportRef = useRef<HTMLDivElement>(null)
  const reducedMotion = useReducedMotion()

  const terms = searchTerms(query)
  const matches = groups.map((group) => ({ ...group, items: group.items.filter((item) => matchesTerms(item, terms)) }))
  const total = matches.reduce((count, group) => count + group.items.length, 0)
  const activeGroup = matches.find((group) => group.label === selectedType)
  const visibleGroups = (activeGroup ? [activeGroup] : matches).filter((group) => group.items.length > 0)
  const count = activeGroup?.items.length ?? total
  const correction = total === 0 ? findCorrection(terms, groups.flatMap(({ items }) => items)) : undefined
  const status = `${count} ${count === 1 ? 'result' : 'results'}${query ? ` for “${query}”` : ''}${activeGroup ? ` in ${activeGroup.label}` : ''}`

  function applyQuery(value: string) {
    const nextQuery = value.trim()
    setDraft(nextQuery)
    setQuery(nextQuery)
    viewportRef.current?.scrollTo({ top: 0 })
  }

  function selectType(type?: string) {
    setSelectedType(type)
    viewportRef.current?.scrollTo({ top: 0 })
  }

  function applyCorrection(value: string) {
    const correctedTerms = searchTerms(value)
    const selectedGroup = groups.find((group) => group.label === selectedType)
    if (selectedGroup && !selectedGroup.items.some((item) => matchesTerms(item, correctedTerms))) selectType()

    applyQuery(value)
    inputRef.current?.focus()
  }

  return (
    <Card>
      <div className="space-y-3 border-b border-DividerStrokeColorDefault p-4">
        <form role="search" aria-label={label} className="flex gap-2" onSubmit={(event) => {
          event.preventDefault()
          applyQuery(draft)
        }}>
          <TextBox
            ref={inputRef}
            type="search"
            size="large"
            className="flex-1"
            aria-label={label}
            placeholder="Search the gallery"
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
          />
          <Button type="submit" size="large" variant="accent" startIcon={<SearchIcon />}>Search</Button>
        </form>
        <div role="group" aria-label="Content type" className="flex flex-wrap gap-1">
          <Button
            ref={allTypesRef}
            size="small"
            variant={activeGroup ? 'subtle' : 'standard'}
            aria-pressed={!activeGroup}
            aria-controls={id}
            onClick={() => selectType()}
          >
            All <span className="typography-caption tabular-nums text-TextFillColorSecondary">{total}</span>
          </Button>
          {matches.map((group) => (
            <Button
              key={group.label}
              size="small"
              variant={group === activeGroup ? 'standard' : 'subtle'}
              aria-pressed={group === activeGroup}
              aria-controls={id}
              onClick={() => selectType(group.label)}
            >
              {group.label} <span className="typography-caption tabular-nums text-TextFillColorSecondary">{group.items.length}</span>
            </Button>
          ))}
        </div>
      </div>

      <div id={id}>
        <p role="status" className={count ? 'px-4 pt-3 typography-caption text-TextFillColorSecondary wrap-anywhere' : 'sr-only'}>{status}</p>
        {count > 0 ? (
          <ScrollView ref={viewportRef} orientation="vertical" aria-label={`Results for ${label.toLowerCase()}`} className="max-h-96">
            <motion.div
              key={JSON.stringify([query, activeGroup?.label])}
              className={groupStyles({ layout })}
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'tween', duration: 0.083, ease: 'linear' }}
            >
              {visibleGroups.map(({ label: groupLabel, icon: Icon, items }) => (
                <section key={groupLabel} className="min-w-0 space-y-2">
                  <h3 className="flex items-center gap-2 typography-body-strong wrap-anywhere">
                    {Icon && (
                      <span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-sm bg-SubtleFillColorSecondary text-AccentTextFillColorPrimary">
                        <Icon className="size-4" />
                      </span>
                    )}
                    {groupLabel}
                  </h3>
                  <ul className="divide-y divide-DividerStrokeColorDefault rounded-lg border border-CardStrokeColorDefault bg-ControlFillColorDefault">
                    {items.map(({ title, description, to }) => (
                      <li key={to} className="first:rounded-t-lg last:rounded-b-lg">
                        <Link to={to} className="group flex items-center justify-between gap-2 rounded-[inherit] px-3 py-2 hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
                          <span className="min-w-0 space-y-0.5 wrap-anywhere">
                            <span className="block typography-body-strong group-hover:text-AccentTextFillColorPrimary">{title}</span>
                            <span className="block typography-caption text-TextFillColorSecondary">{description}</span>
                          </span>
                          <ChevronDownIcon className="size-4 shrink-0 -rotate-90 text-TextFillColorSecondary rtl:rotate-90" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </motion.div>
          </ScrollView>
        ) : (
          <EmptyState
            as="h3"
            title={query ? `No results for “${query}”` : 'No results found'}
            description={total > 0 && activeGroup ? `There are no matches in ${activeGroup.label}.` : !correction && 'Try a different search term.'}
            icon={<SearchIcon />}
            actions={correction ? (
              <Button onClick={() => applyCorrection(correction)}>Did you mean “{correction}”?</Button>
            ) : total > 0 ? (
              <Button onClick={() => {
                allTypesRef.current?.focus()
                selectType()
              }}>Search all types</Button>
            ) : undefined}
          />
        )}
      </div>
    </Card>
  )
}
