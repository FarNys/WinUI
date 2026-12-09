import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useId, useRef, useState, type FormEvent } from 'react'
import { Card } from '@/components/blocks/Card'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { StarIcon } from '@/components/icons/StarIcon'
import { Button } from '@/components/primitives/Button'
import { TextareaBox } from '@/components/primitives/TextareaBox'

const ratings = [1, 2, 3, 4, 5] as const
type Rating = typeof ratings[number]

export type FeedbackResponse =
  | { kind: 'helpful'; helpful: boolean }
  | { kind: 'rating'; rating: Rating; message: string }
  | { kind: 'message'; message: string }

export type FeedbackCardProps = {
  title: string
  description: string
  kind: FeedbackResponse['kind']
  onSubmit: (response: FeedbackResponse) => void
  onReset?: () => void
  className?: string
}

export function FeedbackCard({ title, description, kind, onSubmit, onReset, className }: FeedbackCardProps) {
  const id = useId()
  const heading = useRef<HTMLHeadingElement>(null)
  const reducedMotion = useReducedMotion()
  const [submitted, setSubmitted] = useState(false)
  const [rating, setRating] = useState<Rating>()
  const [message, setMessage] = useState('')
  const trimmedMessage = message.trim()

  function submit(response: FeedbackResponse) {
    onSubmit(response)
    heading.current?.focus()
    setSubmitted(true)
  }

  function submitForm(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (kind === 'rating' && rating) submit({ kind, rating, message: trimmedMessage })
    if (kind === 'message' && trimmedMessage) submit({ kind, message: trimmedMessage })
  }

  function reset() {
    heading.current?.focus()
    setSubmitted(false)
    setMessage('')
    setRating(undefined)
    onReset?.()
  }

  return (
    <Card role="region" aria-labelledby={`${id}-title`} className={className}>
      <div className="space-y-4 p-4 sm:p-5">
        <div className="space-y-1">
          <h2 id={`${id}-title`} ref={heading} tabIndex={-1} className="typography-subtitle wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">{title}</h2>
          <p className="typography-body wrap-anywhere text-TextFillColorSecondary">{description}</p>
        </div>
        <div role="status" className="empty:absolute">
          {submitted && (
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ type: 'tween', duration: 0.083, ease: 'linear' }}
              className="flex items-center gap-2 typography-body-strong"
            >
              <span className="grid size-8 shrink-0 place-items-center rounded-full bg-SystemFillColorSuccessBackground text-SystemFillColorSuccess"><CheckIcon /></span>
              Thanks for your feedback.
            </motion.p>
          )}
        </div>
        {submitted ? (
          onReset && <Button variant="subtle" onClick={reset}>Try again</Button>
        ) : kind === 'helpful' ? (
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => submit({ kind, helpful: true })}>Yes</Button>
            <Button onClick={() => submit({ kind, helpful: false })}>No</Button>
          </div>
        ) : (
          <form onSubmit={submitForm} className="space-y-4">
            {kind === 'rating' && (
              <fieldset className="min-w-0">
                <legend className="mb-1 typography-body-strong">Rating</legend>
                <div className="flex flex-wrap gap-1">
                  {ratings.map((value) => {
                    const filled = rating !== undefined && value <= rating
                    return (
                      <label key={value} className="relative cursor-pointer">
                        <input
                          type="radio"
                          name={`${id}-rating`}
                          value={value}
                          checked={value === rating}
                          aria-label={`${value} ${value === 1 ? 'star' : 'stars'}`}
                          onChange={() => setRating(value)}
                          className="peer sr-only"
                        />
                        <span className={cn(
                          'grid size-control-medium place-items-center rounded-sm hover:bg-SubtleFillColorSecondary peer-focus-visible:outline-2 peer-focus-visible:outline-offset-1 peer-focus-visible:outline-FocusStrokeColorOuter',
                          filled ? 'text-AccentTextFillColorPrimary' : 'text-TextFillColorSecondary',
                        )}>
                          <StarIcon filled={filled} className="size-5" />
                        </span>
                      </label>
                    )
                  })}
                </div>
              </fieldset>
            )}
            <div className="space-y-1">
              <label htmlFor={`${id}-message`} className="block typography-body-strong">
                {kind === 'rating' ? 'Comment (optional)' : 'Your feedback'}
              </label>
              <TextareaBox
                id={`${id}-message`}
                rows={kind === 'rating' ? 2 : 3}
                maxLength={500}
                required={kind === 'message'}
                value={message}
                onChange={(event) => setMessage(event.currentTarget.value)}
                placeholder={kind === 'rating' ? 'Tell us about your experience' : 'What would you like to share?'}
                className="w-full"
              />
            </div>
            <Button type="submit" variant="accent" disabled={kind === 'rating' ? rating === undefined : !trimmedMessage}>Send feedback</Button>
          </form>
        )}
      </div>
    </Card>
  )
}
