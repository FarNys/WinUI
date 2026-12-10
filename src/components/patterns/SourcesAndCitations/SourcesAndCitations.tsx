import { createContext, useContext, useId, type ReactElement, type ReactNode } from 'react'
import { Popover } from '@/components/blocks/Popover'
import { DismissIcon } from '@/components/icons/DismissIcon'
import { Button } from '@/components/primitives/Button'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'

export type CitationSource = {
  id: string
  title: string
  section?: string
  excerpt: string
  href?: string
}

const SourcesContext = createContext<readonly CitationSource[]>([])

export function SourcesRoot({ sources, children }: { sources: readonly CitationSource[]; children: ReactNode }) {
  return <SourcesContext value={sources}>{children}</SourcesContext>
}

function SourcePreview({ source, label, trigger, children }: {
  source: CitationSource
  label: string
  trigger: ReactElement
  children: ReactNode
}) {
  const { title, section, excerpt, href } = source

  return (
    <Popover.Root>
      <Popover.Trigger aria-label={label} render={trigger}>{children}</Popover.Trigger>
      <Popover.Content contentClassName="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <Popover.Title dir="auto">{section ?? title}</Popover.Title>
            {section && <Popover.Description dir="auto" className="typography-caption">{title}</Popover.Description>}
          </div>
          <Popover.Close render={<Button size="xsmall" variant="subtle" icon={<DismissIcon />} aria-label="Close source preview" />} />
        </div>
        <blockquote cite={href} dir="auto" className="border-s-2 border-AccentFillColorDefault ps-3 typography-body wrap-anywhere forced-colors:border-SystemColorWindowTextColor">
          {excerpt}
        </blockquote>
        {href && <HyperlinkButton href={href} size="small" className="px-0">Open source</HyperlinkButton>}
      </Popover.Content>
    </Popover.Root>
  )
}

function sourceLabel(source: CitationSource) {
  return source.section ? `${source.title}, ${source.section}` : source.title
}

export function InlineCitation({ sourceId }: { sourceId: string }) {
  const sources = useContext(SourcesContext)
  const index = sources.findIndex(({ id }) => id === sourceId)
  const source = sources[index]
  if (!source) return null

  return (
    <SourcePreview
      source={source}
      label={`Citation ${index + 1}, ${sourceLabel(source)}`}
      trigger={<Button size="xsmall" className="mx-1 min-w-control-xsmall rounded-full px-1.5 align-middle tabular-nums text-AccentTextFillColorPrimary forced-colors:text-SystemColorButtonTextColor" />}
    >
      {index + 1}
    </SourcePreview>
  )
}

export function SourceList({ label = 'Sources' }: { label?: string }) {
  const sources = useContext(SourcesContext)
  const labelId = useId()
  if (sources.length === 0) return null

  return (
    <section aria-labelledby={labelId} className="space-y-1">
      <p id={labelId} className="typography-body-strong">{label}</p>
      <ol role="list" className="grid list-none gap-1 rounded-lg border border-CardStrokeColorDefault bg-LayerFillColorDefault p-1 forced-colors:border-SystemColorWindowTextColor">
        {sources.map((source, index) => (
          <li key={source.id} className="min-w-0">
            <SourcePreview
              source={source}
              label={`Source ${index + 1}, ${sourceLabel(source)}`}
              trigger={<Button variant="subtle" className="w-full justify-start gap-2 px-2 py-1 text-start" />}
            >
              <span className="inline-flex h-control-xsmall min-w-control-xsmall shrink-0 items-center justify-center rounded-full bg-ControlAltFillColorSecondary px-1 typography-caption tabular-nums text-AccentTextFillColorPrimary forced-colors:text-SystemColorButtonTextColor">
                {index + 1}
              </span>
              <span dir="auto" className="min-w-0 grow typography-body wrap-anywhere">
                <span className="block">{source.section ?? source.title}</span>
                {source.section && <span className="block typography-caption text-TextFillColorSecondary">{source.title}</span>}
              </span>
            </SourcePreview>
          </li>
        ))}
      </ol>
    </section>
  )
}

