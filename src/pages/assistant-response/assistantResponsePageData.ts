export const documentTitle = 'Workspace rollout brief'
export const defaultPrompt = 'Summarize this document in three bullets with citations.'

export const summaryPlan = {
  title: 'Plan for the document summary',
  steps: [
    { id: 'read', title: 'Read the rollout brief' },
    { id: 'extract', title: 'Identify dates, criteria, and owners' },
    { id: 'sources', title: 'Match each point to its source' },
  ],
} as const

export const documentSections = [
  {
    id: 'rollout-schedule',
    title: 'Rollout schedule',
    excerpt: 'Support and Operations will pilot the new workspace on March 4. The workspace will open to all teams on March 18 if the pilot meets the readiness criteria.',
    summary: 'Support and Operations begin the pilot on March 4. A wider rollout is planned for March 18 if the pilot meets the readiness criteria.',
  },
  {
    id: 'readiness-criteria',
    title: 'Readiness criteria',
    excerpt: 'Before expanding the rollout, the launch team will verify that at least 90% of pilot users have completed onboarding and that no critical access issues remain open.',
    summary: 'Before expanding, confirm that at least 90% of pilot users are onboarded and that no critical access issues remain open.',
  },
  {
    id: 'launch-ownership',
    title: 'Launch ownership',
    excerpt: 'The IT team owns access and migration. Team leads will schedule training and send feedback from their teams to the launch team during the pilot.',
    summary: 'IT handles access and migration. Team leads organize training and collect feedback during the pilot.',
  },
] as const

let wordOffset = 0
export const summaryPoints = documentSections.map(({ id, title, excerpt, summary }) => {
  const words = summary.split(' ')
  const start = wordOffset
  wordOffset += words.length

  return {
    source: { id, title: documentTitle, section: title, excerpt },
    words,
    start,
    end: wordOffset,
  }
})
export const summaryWordCount = wordOffset

export const assistantResponseSources = [
  {
    label: 'Microsoft guidance on AI citations',
    href: 'https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance#4-encourage-fact-checking-using-citations-and-direct-quotes',
  },
] as const

export const assistantResponseExample = `import { AssistantResponse } from '@/components/patterns/AssistantResponse'
import { SourcesAndCitations } from '@/components/patterns/SourcesAndCitations'

const excerpt = 'Support and Operations will pilot the new workspace on March 4.'
const sources = [{
  id: 'rollout-schedule',
  title: 'Workspace rollout brief',
  section: 'Rollout schedule',
  excerpt,
}]

<AssistantResponse status="complete" copyText={excerpt}>
  <SourcesAndCitations.Root sources={sources}>
    <p>
      {excerpt}
      <SourcesAndCitations.Citation sourceId="rollout-schedule" />
    </p>
    <SourcesAndCitations.List />
  </SourcesAndCitations.Root>
</AssistantResponse>`

export const plannedAssistantResponseExample = `import { AssistantResponse } from '@/components/patterns/AssistantResponse'
import { Plan, type PlanStep } from '@/components/patterns/Plan'

function PlannedSummary({ steps, text, isStreaming }: {
  steps: readonly PlanStep[]
  text: string
  isStreaming: boolean
}) {
  const planComplete = steps.length > 0 && steps.every(({ status }) => status === 'done')

  return (
    <div className="space-y-4">
      <Plan title="Plan for the document summary" steps={steps} defaultOpen />
      {planComplete && (
        <AssistantResponse status={isStreaming ? 'streaming' : 'complete'} copyText={text}>
          <p>{text}</p>
        </AssistantResponse>
      )}
    </div>
  )
}`
