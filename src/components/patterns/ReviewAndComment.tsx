import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Card } from '@/components/blocks/Card'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { StarIcon } from '@/components/icons/StarIcon'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { TextareaBox } from '@/components/primitives/TextareaBox'

const ratingValues = [1, 2, 3, 4, 5] as const
const descendingRatings = [...ratingValues].reverse()

export type Comment = {
  id: string
  author: string
  posted: string
  message: string
}

export type ProductReview = Comment & {
  rating: typeof ratingValues[number]
  ownReview?: boolean
}

function CommentByline({ author, posted }: Pick<Comment, 'author' | 'posted'>) {
  return (
    <div className="flex items-center gap-2">
      <Avatar name={author} aria-hidden="true" />
      <div className="min-w-0 wrap-anywhere">
        <p className="typography-body-strong">{author}</p>
        <p className="typography-caption text-TextFillColorSecondary">{posted}</p>
      </div>
    </div>
  )
}

function ReviewStars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`Rated ${rating} out of 5`} className="inline-flex gap-0.5 text-AccentTextFillColorPrimary">
      {ratingValues.map((value) => (
        <StarIcon key={value} filled={value <= rating} className="size-4" />
      ))}
    </span>
  )
}

export function ProductReviews({ product, reviews }: { product: string; reviews: readonly ProductReview[] }) {
  const [helpfulReviews, setHelpfulReviews] = useState<readonly string[]>([])
  const count = reviews.length
  const average = count ? reviews.reduce((sum, review) => sum + review.rating, 0) / count : 0

  return (
    <Card className="@container divide-y divide-CardStrokeColorDefault">
      <div className="grid gap-4 p-4 @min-[28rem]:grid-cols-[1fr_1.2fr] @min-[28rem]:items-center">
        <div className="space-y-1">
          <h3 className="typography-body-strong wrap-anywhere">{product}</h3>
          <p className="typography-title tabular-nums">{count ? `${average.toFixed(1)} / 5` : 'No ratings yet'}</p>
          <p className="typography-caption text-TextFillColorSecondary">{count} {count === 1 ? 'review' : 'reviews'}</p>
        </div>
        {count > 0 && (
          <ul aria-label="Rating breakdown" className="space-y-1">
            {descendingRatings.map((value) => {
              const matches = reviews.filter((review) => review.rating === value).length
              return (
                <li key={value} className="grid grid-cols-[1rem_minmax(0,1fr)_2rem] items-center gap-2 typography-caption tabular-nums">
                  <span><span className="sr-only">Rated </span>{value}<span className="sr-only"> out of 5</span></span>
                  <span aria-hidden="true" className="h-1 overflow-clip rounded-full bg-ControlAltFillColorTertiary">
                    <span className="block h-full rounded-full bg-AccentFillColorDefault" style={{ width: `${matches / count * 100}%` }} />
                  </span>
                  <span className="text-right text-TextFillColorSecondary">{matches}<span className="sr-only"> reviews</span></span>
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {count > 0 && (
        <ul aria-label="Customer reviews" className="divide-y divide-CardStrokeColorDefault">
          {reviews.map((review) => (
            <li key={review.id} className="space-y-2 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CommentByline author={review.author} posted={review.posted} />
                <ReviewStars rating={review.rating} />
              </div>
              {review.message && <p className="typography-body whitespace-pre-wrap wrap-anywhere">{review.message}</p>}
              {!review.ownReview && (
                <Button
                  size="small"
                  aria-label={`Helpful review by ${review.author}`}
                  aria-pressed={helpfulReviews.includes(review.id)}
                  variant={helpfulReviews.includes(review.id) ? 'accent' : 'standard'}
                  onClick={() => setHelpfulReviews((previous) => previous.includes(review.id)
                    ? previous.filter((id) => id !== review.id)
                    : [...previous, review.id])}
                >
                  Helpful
                </Button>
              )}
            </li>
          ))}
        </ul>
      )}
    </Card>
  )
}

export function CommentThread({ subject, comment, initialReplies, replyAuthor }: {
  subject: string
  comment: Comment
  initialReplies: readonly Comment[]
  replyAuthor: string
}) {
  const id = useId()
  const nextReply = useRef(0)
  const editor = useRef<HTMLTextAreaElement>(null)
  const reducedMotion = useReducedMotion()
  const [replies, setReplies] = useState(initialReplies)
  const [draft, setDraft] = useState('')
  const [resolved, setResolved] = useState(false)

  function postReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const message = draft.trim()
    if (resolved || !message) return

    nextReply.current += 1
    const reply = { id: `${id}-${nextReply.current}`, author: replyAuthor, posted: 'Just now', message }
    setReplies((previous) => [...previous, reply])
    setDraft('')
    editor.current?.focus()
  }

  return (
    <Card className="divide-y divide-CardStrokeColorDefault">
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          <h3 className="typography-body-strong wrap-anywhere">{subject}</h3>
          <span role="status">
            <Badge variant="tint" color={resolved ? 'success' : 'brand'} size="xsmall" startIcon={resolved ? <CheckIcon /> : undefined}>
              {resolved ? 'Resolved' : 'Open'}
            </Badge>
          </span>
        </div>
        <Button size="small" onClick={() => setResolved((previous) => !previous)}>
          {resolved ? 'Reopen thread' : 'Resolve thread'}
        </Button>
      </div>
      <div className="space-y-4 p-4">
        <div className="space-y-2">
          <CommentByline author={comment.author} posted={comment.posted} />
          <p className="typography-body whitespace-pre-wrap wrap-anywhere">{comment.message}</p>
        </div>
        {replies.length > 0 && (
          <ol aria-label="Replies" className="space-y-4 border-s-2 border-CardStrokeColorDefault ps-3">
            {replies.map((reply, index) => (
              <motion.li
                key={reply.id}
                initial={reducedMotion || index < initialReplies.length ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.083, ease: 'linear' }}
                className="space-y-2"
              >
                <CommentByline author={reply.author} posted={reply.posted} />
                <p className="typography-body whitespace-pre-wrap wrap-anywhere">{reply.message}</p>
              </motion.li>
            ))}
          </ol>
        )}
        <span className="sr-only" role="status">
          {replies.length > initialReplies.length && `Reply posted. ${replies.length} replies in this thread.`}
        </span>
      </div>
      {!resolved && (
        <form onSubmit={postReply} className="space-y-2 p-4">
          <label htmlFor={id} className="block typography-body-strong">Reply</label>
          <TextareaBox
            ref={editor}
            id={id}
            rows={2}
            maxLength={500}
            value={draft}
            onChange={(event) => setDraft(event.currentTarget.value)}
            placeholder="Add to the discussion"
            className="w-full"
          />
          <Button type="submit" variant="accent" disabled={!draft.trim()}>Post reply</Button>
        </form>
      )}
    </Card>
  )
}
