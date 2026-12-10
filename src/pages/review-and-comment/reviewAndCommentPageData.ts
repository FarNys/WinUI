import type { Comment, ProductReview } from '@/components/patterns/ReviewAndComment'

export const reviewProduct = 'Fieldnotes Planner'

export const productReviews = [
  { id: 'morgan', author: 'Morgan Chen', rating: 5, posted: 'Dec 8', message: 'Weekly planning finally feels simple. I can see deadlines and meeting notes in one place.' },
  { id: 'avery', author: 'Avery Brooks', rating: 4, posted: 'Dec 6', message: 'The week view is clear. I’d love a way to duplicate a checklist from last week.' },
  { id: 'sam', author: 'Sam Rivera', rating: 5, posted: 'Dec 2', message: 'Keyboard shortcuts make it easy to add tasks without leaving the calendar.' },
] satisfies readonly ProductReview[]

export const threadSubject = 'Weekly view header'
export const threadComment = {
  id: 'header',
  author: 'Nina Patel',
  posted: 'Yesterday',
  message: 'Could we keep the date range visible while scrolling? It’s easy to lose track of which week I’m editing.',
} satisfies Comment

export const threadReplies = [
  { id: 'reply-1', author: 'Elias James', posted: 'Yesterday', message: 'I’ve moved the date range into the sticky header. It now stays visible beside the navigation buttons.' },
] satisfies readonly Comment[]

export const reviewSources = [
  { label: 'WinUI rating guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/rating' },
] as const

export const reviewsExample = `import { ProductReviews } from '@/components/patterns/ReviewAndComment'

<ProductReviews
  product="Fieldnotes Planner"
  reviews={[{
    id: 'morgan',
    author: 'Morgan Chen',
    posted: 'Dec 8',
    rating: 5,
    message: 'I can see deadlines and meeting notes in one place.',
  }]}
/>`

export const writeReviewExample = `import { FeedbackCard } from '@/components/patterns/FeedbackCard'

<FeedbackCard
  kind="rating"
  title="Rate Fieldnotes Planner"
  description="Choose a rating and add an optional comment."
  onSubmit={(response) => {
    if (response.kind === 'rating') publishReview(response)
  }}
/>`

export const commentThreadExample = `import { CommentThread } from '@/components/patterns/ReviewAndComment'

<CommentThread
  subject="Weekly view header"
  comment={{
    id: 'header',
    author: 'Nina Patel',
    posted: 'Yesterday',
    message: 'Could we keep the date range visible while scrolling?',
  }}
  initialReplies={[]}
  replyAuthor="You"
/>`
