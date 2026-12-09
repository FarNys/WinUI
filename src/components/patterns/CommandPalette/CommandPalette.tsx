import { Autocomplete } from '@base-ui/react/autocomplete'
import { Dialog as BaseDialog } from '@base-ui/react/dialog'
import { cn } from 'cn'
import { useId, useRef, type ReactNode } from 'react'
import { suggestionItemStyles } from '@/components/blocks/ComboboxSuggestions'
import { Dialog, type DialogContentProps } from '@/components/blocks/Dialog'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { SearchIcon } from '@/components/icons/SearchIcon'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'
import { Surface } from '@/components/primitives/Surface'

export type CommandPaletteItem = {
  id: string
  label: string
  description?: string
  keywords?: readonly string[]
  icon?: ReactNode
}

export type CommandPaletteGroup<Item extends CommandPaletteItem = CommandPaletteItem> = {
  label: string
  items: readonly Item[]
}

type CommandPaletteContentProps<Item extends CommandPaletteItem> = {
  title: string
  placeholder: string
  groups: readonly CommandPaletteGroup<Item>[]
  onSelect: (item: Item) => void
  emptyMessage?: string
  finalFocus?: DialogContentProps['finalFocus']
}

export function CommandPaletteKey({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-flex min-h-5 min-w-5 shrink-0 items-center justify-center rounded-sm border border-ControlStrokeColorDefault bg-ControlFillColorDefault px-1 font-sans text-xs leading-none text-TextFillColorSecondary">
      {children}
    </kbd>
  )
}

export function CommandPaletteContent<Item extends CommandPaletteItem>({
  title, placeholder, groups, onSelect, emptyMessage = 'No matching commands.', finalFocus,
}: CommandPaletteContentProps<Item>) {
  const inputRef = useRef<HTMLInputElement>(null)
  const instructionsId = useId()
  const { contains } = Autocomplete.useFilter()

  function matches(item: Item, query: string) {
    const searchableText = [item.label, item.description, ...(item.keywords ?? [])].join(' ')
    return query.trim().split(/\s+/).every((word) => contains(searchableText, word))
  }

  return (
    <Dialog.Content
      className="max-w-[576px]"
      backdropClassName="bg-SolidBackgroundFillColorQuarternary/30 backdrop-blur-[2px] forced-colors:bg-transparent"
      initialFocus={inputRef}
      finalFocus={finalFocus}
    >
      <Autocomplete.Root<readonly CommandPaletteGroup<Item>[]>
        inline
        open
        autoHighlight
        items={groups}
        filter={matches}
        itemToStringValue={(item) => item.label}
      >
        <Surface material="acrylic" className="flex min-h-0 flex-col">
          <div className="shrink-0 border-b border-DividerStrokeColorDefault px-3 pt-2 pb-3 sm:px-4">
            <div className="mb-1 flex items-center justify-between gap-2">
              <BaseDialog.Title className="typography-body-strong">{title}</BaseDialog.Title>
              <Dialog.Action variant="subtle" size="small" icon={<DismissIcon />} aria-label="Close palette" />
            </div>
            <Autocomplete.InputGroup className="flex min-h-control-large items-center gap-2 rounded-sm border border-ControlStrokeColorDefault bg-ControlFillColorDefault px-3 focus-within:border-b-AccentFillColorDefault focus-within:shadow-[inset_0_-1px_var(--color-AccentFillColorDefault)] forced-colors:focus-within:border-b-SystemColorHighlightColor">
              <SearchIcon className="size-4 shrink-0 text-TextFillColorSecondary" />
              <Autocomplete.Input
                ref={inputRef}
                aria-label={placeholder}
                aria-describedby={instructionsId}
                placeholder={placeholder}
                className="min-w-0 flex-1 self-stretch typography-body outline-none placeholder:text-TextFillColorSecondary"
              />
              <Autocomplete.Clear render={<Button size="xsmall" variant="subtle" icon={<DismissIcon />} aria-label="Clear search" />} />
            </Autocomplete.InputGroup>
          </div>

          <ScrollView
            orientation="vertical"
            className="max-h-80 flex-auto"
            viewportClassName="overscroll-contain"
            contentClassName="p-2"
            tabIndex={-1}
            onMouseDown={(event) => {
              // Clicking between options should keep keyboard navigation in the search input.
              if (event.target === event.currentTarget || event.target === event.currentTarget.firstElementChild) event.preventDefault()
            }}
          >
            <Autocomplete.Empty className="px-3 py-5 typography-body text-TextFillColorSecondary empty:p-0">
              {emptyMessage}
            </Autocomplete.Empty>
            <Autocomplete.List aria-label="Results" className="space-y-2 empty:hidden">
              {(group: CommandPaletteGroup<Item>) => (
                <Autocomplete.Group key={group.label} items={group.items}>
                  <Autocomplete.GroupLabel className="px-3 pt-1 pb-1.5 typography-caption text-TextFillColorSecondary">
                    {group.label}
                  </Autocomplete.GroupLabel>
                  <Autocomplete.Collection>
                    {(item: Item) => (
                      <Autocomplete.Item key={item.id} value={item} onClick={() => onSelect(item)} className={cn(suggestionItemStyles, 'group gap-3 py-2')}>
                        {item.icon != null && (
                          <span aria-hidden="true" className="shrink-0 text-TextFillColorSecondary [&>svg]:size-4">{item.icon}</span>
                        )}
                        <span className="min-w-0 flex-1 wrap-anywhere">
                          <span className="block typography-body-strong">{item.label}</span>
                          {item.description && (
                            <span className="block typography-caption text-TextFillColorSecondary">{item.description}</span>
                          )}
                        </span>
                        <span aria-hidden="true" className="invisible shrink-0 text-TextFillColorSecondary group-data-highlighted:visible">↵</span>
                      </Autocomplete.Item>
                    )}
                  </Autocomplete.Collection>
                </Autocomplete.Group>
              )}
            </Autocomplete.List>
          </ScrollView>

          <p id={instructionsId} className="sr-only">Use the up and down arrow keys to move, Enter to select, and Escape to close.</p>
          <div aria-hidden="true" className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-2 border-t border-DividerStrokeColorDefault px-3 py-2.5 typography-caption text-TextFillColorSecondary sm:px-4">
            <span className="inline-flex items-center gap-1"><CommandPaletteKey>↑</CommandPaletteKey><CommandPaletteKey>↓</CommandPaletteKey> Move</span>
            <span className="inline-flex items-center gap-1"><CommandPaletteKey>Enter</CommandPaletteKey> Select</span>
            <span className="inline-flex items-center gap-1"><CommandPaletteKey>Esc</CommandPaletteKey> Close</span>
          </div>
        </Surface>
      </Autocomplete.Root>
    </Dialog.Content>
  )
}
