import type { FeedbackCardProps } from '@/components/patterns/FeedbackCard'

export const feedbackSources = [
  { label: 'WinUI rating control', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/rating' },
  { label: 'WinUI Gallery sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/RatingControl/RatingControlPage.xaml' },
]

export const feedbackExamples = [
  {
    kind: 'helpful',
    title: 'Was this article helpful?',
    description: 'Let us know if this guide answered your question.',
    label: 'Yes or no',
  },
  {
    kind: 'rating',
    title: 'Rate your support experience',
    description: 'How satisfied were you with the help you received?',
    label: 'Star rating',
  },
  {
    kind: 'message',
    title: 'Help improve your workspace',
    description: 'Share an idea or tell us what got in your way.',
    label: 'Written feedback',
  },
] as const satisfies readonly (Pick<FeedbackCardProps, 'kind' | 'title' | 'description'> & { label: string })[]

export function feedbackExampleCode({ kind, title, description }: typeof feedbackExamples[number]) {
  return `import { FeedbackCard, type FeedbackCardProps } from '@/components/patterns/FeedbackCard'

export function Example({ onSubmit }: Pick<FeedbackCardProps, 'onSubmit'>) {
  return (
    <FeedbackCard
      kind="${kind}"
      title="${title}"
      description="${description}"
      onSubmit={onSubmit}
    />
  )
}`
}
