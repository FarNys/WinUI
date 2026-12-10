import { useEffect, useState } from 'react'
import { Dialog } from '@/components/blocks/Dialog'
import { AttachIcon } from '@/components/icons/AttachIcon'
import { AssistantResponse, type AssistantResponseStatus } from '@/components/patterns/AssistantResponse'
import { Plan, type PlanStep } from '@/components/patterns/Plan'
import { PromptInput } from '@/components/patterns/PromptInput'
import { SourcesAndCitations } from '@/components/patterns/SourcesAndCitations'
import { Button } from '@/components/primitives/Button'
import { Checkbox } from '@/components/primitives/Checkbox'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  assistantResponseExample,
  assistantResponseSources,
  defaultPrompt,
  documentSections,
  documentTitle,
  plannedAssistantResponseExample,
  summaryPlan,
  summaryPoints,
  summaryWordCount,
} from './assistantResponsePageData'

type DemoResponse = {
  status: AssistantResponseStatus | 'planning' | 'planning-stopped'
  completedSteps: number
  visibleWords: number
  shouldFail: boolean
}

function SampleDocument() {
  return (
    <Dialog.Root>
      <Dialog.Trigger render={<Button size="small" variant="subtle" startIcon={<AttachIcon />} />}>
        {documentTitle}
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Body title={documentTitle} closeLabel="Close document" contentClassName="space-y-4">
          {documentSections.map(({ id, title, excerpt }) => (
            <section key={id} className="space-y-1">
              <h3 className="typography-body-strong">{title}</h3>
              <p className="typography-body text-TextFillColorSecondary">{excerpt}</p>
            </section>
          ))}
        </Dialog.Body>
      </Dialog.Content>
    </Dialog.Root>
  )
}

function DocumentSummaryExample({ withPlan = false }: { withPlan?: boolean }) {
  const [prompt, setPrompt] = useState(defaultPrompt)
  const [failNext, setFailNext] = useState(false)
  const [response, setResponse] = useState<DemoResponse | null>(null)
  const [planOpen, setPlanOpen] = useState(true)
  const headingId = withPlan ? 'planned-document-summary' : 'document-summary'
  const isPlanning = response?.status === 'planning'
  const planningStopped = response?.status === 'planning-stopped'

  function start(shouldFail: boolean) {
    setPlanOpen(true)
    setResponse({ status: withPlan ? 'planning' : 'streaming', completedSteps: 0, visibleWords: 0, shouldFail })
  }

  useEffect(() => {
    if (!response || (response.status !== 'planning' && response.status !== 'streaming')) return

    const planning = response.status === 'planning'
    const delay = planning ? 900 : response.shouldFail ? 650 : response.visibleWords === 0 ? 320 : 95
    const timer = window.setTimeout(() => {
      setResponse((current) => {
        if (current !== response) return current
        if (planning) {
          const completedSteps = response.completedSteps + 1
          const status = completedSteps === summaryPlan.steps.length ? 'streaming' : 'planning'
          return { ...response, completedSteps, status }
        }
        if (response.shouldFail) return { ...response, status: 'error' }

        const visibleWords = Math.min(response.visibleWords + 3, summaryWordCount)
        return { ...response, status: visibleWords === summaryWordCount ? 'complete' : 'streaming', visibleWords }
      })
    }, delay)

    return () => window.clearTimeout(timer)
  }, [response])

  const visibleWords = response?.visibleWords ?? 0
  const visiblePoints = summaryPoints.filter(({ start }) => visibleWords > start).map((point) => ({
    ...point,
    text: point.words.slice(0, visibleWords - point.start).join(' '),
    showCitation: visibleWords >= point.end,
  }))
  const citedSources = visiblePoints.filter(({ showCitation }) => showCitation).map(({ source }) => source)
  const planSteps = response && withPlan && summaryPlan.steps.map((step, index): PlanStep => {
    if (index < response.completedSteps) return { ...step, status: 'done' }
    return { ...step, status: isPlanning && index === response.completedSteps ? 'running' : 'pending' }
  })

  return (
    <section aria-labelledby={headingId} className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 id={headingId} className="typography-subtitle">{withPlan ? 'Summarize with a plan' : 'Summarize a document'}</h2>
        <Checkbox size="small" checked={failNext} onCheckedChange={(checked) => setFailNext(checked === true)}>
          Simulate an error on next send
        </Checkbox>
      </div>
      <div className="space-y-4 rounded-lg border border-CardStrokeColorDefault bg-LayerFillColorDefault p-3 forced-colors:border-SystemColorWindowTextColor sm:p-5">
        <PromptInput
          label={withPlan ? 'Planned document summary prompt' : 'Document summary prompt'}
          value={prompt}
          onValueChange={setPrompt}
          onSubmit={() => {
            start(failNext)
            setFailNext(false)
          }}
          submitDisabled={isPlanning || response?.status === 'streaming'}
          attachments={<div className="px-1 pt-1"><SampleDocument /></div>}
        />
        {planSteps && (
          <Plan title={summaryPlan.title} open={planOpen} onOpenChange={setPlanOpen} steps={planSteps} />
        )}
        {(isPlanning || planningStopped) && (
          <div className="flex flex-wrap items-center gap-2">
            <Button size="small" onClick={() => {
              if (planningStopped) {
                start(response.shouldFail)
                return
              }
              setResponse((current) => current?.status === 'planning' ? { ...current, status: 'planning-stopped' } : current)
            }}>
              {planningStopped ? 'Retry plan' : 'Stop planning'}
            </Button>
            <span role="status" className="typography-caption text-TextFillColorSecondary">{planningStopped && 'Planning stopped.'}</span>
          </div>
        )}
        {response && response.status !== 'planning' && response.status !== 'planning-stopped' && (
          <AssistantResponse
            status={response.status}
            onStop={() => setResponse((current) => current && { ...current, status: 'stopped' })}
            onRetry={() => start(false)}
            copyText={visiblePoints.map(({ text }) => `• ${text}`).join('\n')}
          >
            {visiblePoints.length > 0 && (
              <SourcesAndCitations.Root sources={citedSources}>
                <div className="space-y-3">
                  <ul className="list-disc space-y-2 ps-5">
                    {visiblePoints.map(({ source, text, showCitation }) => (
                      <li key={source.id}>
                        {text}
                        {showCitation && <SourcesAndCitations.Citation sourceId={source.id} />}
                      </li>
                    ))}
                  </ul>
                  {response.status !== 'streaming' && <SourcesAndCitations.List />}
                </div>
              </SourcesAndCitations.Root>
            )}
          </AssistantResponse>
        )}
      </div>
      <GalleryExample>{withPlan ? plannedAssistantResponseExample : assistantResponseExample}</GalleryExample>
    </section>
  )
}

export function AssistantResponsePage() {
  return (
    <div className="max-w-5xl space-y-8">
      <GalleryHeader
        title="Assistant Response"
        description="Show an assistant’s answer as it arrives, with controls to stop, retry, and inspect its sources. These demos stream a prepared summary of a sample document."
        sources={assistantResponseSources}
      />

      <DocumentSummaryExample />
      <DocumentSummaryExample withPlan />
    </div>
  )
}
