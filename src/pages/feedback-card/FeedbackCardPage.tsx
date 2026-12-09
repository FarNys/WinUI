import { useState } from 'react'
import { FeedbackCard, type FeedbackResponse } from '@/components/patterns/FeedbackCard'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { feedbackExampleCode, feedbackExamples, feedbackSources } from './feedbackCardPageData'

function FeedbackPreview({ example }: { example: typeof feedbackExamples[number] }) {
  const [response, setResponse] = useState<FeedbackResponse>()

  return (
    <div className="min-w-0 space-y-3">
      <FeedbackCard
        kind={example.kind}
        title={example.title}
        description={example.description}
        onSubmit={setResponse}
        onReset={() => setResponse(undefined)}
      />
      <GalleryExample
        summary={`${example.label} example`}
        notes={response && <pre className="whitespace-pre-wrap wrap-anywhere text-xs/5">{JSON.stringify(response, null, 2)}</pre>}
      >
        {feedbackExampleCode(example)}
      </GalleryExample>
    </div>
  )
}

export function FeedbackCardPage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="FeedbackCard"
        description="Ask a yes-or-no question, collect a star rating, or invite a written response."
        sources={feedbackSources}
      />
      <div className="grid items-start gap-4 @min-[40rem]:grid-cols-2 @min-[64rem]:grid-cols-3">
        {feedbackExamples.map((example) => <FeedbackPreview key={example.kind} example={example} />)}
      </div>
    </div>
  )
}
