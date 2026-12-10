import { useState } from 'react'
import { FeedbackCard } from '@/components/patterns/FeedbackCard'
import { CommentThread, ProductReviews, type ProductReview } from '@/components/patterns/ReviewAndComment'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  commentThreadExample, productReviews, reviewProduct, reviewSources, reviewsExample,
  threadComment, threadReplies, threadSubject, writeReviewExample,
} from './reviewAndCommentPageData'

export function ReviewAndCommentPage() {
  const [newReview, setNewReview] = useState<ProductReview>()

  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Review & Comment"
        description="Show customer ratings, publish a review, and follow up on a discussion."
        sources={reviewSources}
      />
      <div className="grid items-start gap-6 @min-[53rem]:grid-cols-[1.25fr_1fr]">
        <section aria-labelledby="product-reviews-title" className="min-w-0 space-y-3">
          <h2 id="product-reviews-title" className="typography-subtitle">Product reviews</h2>
          <ProductReviews product={reviewProduct} reviews={newReview ? [newReview, ...productReviews] : productReviews} />
          <GalleryExample>{reviewsExample}</GalleryExample>
        </section>
        <section aria-labelledby="write-review-title" className="min-w-0 space-y-3">
          <h2 id="write-review-title" className="typography-subtitle">Write a review</h2>
          <FeedbackCard
            kind="rating"
            title={`Rate ${reviewProduct}`}
            description="Choose a rating and add an optional comment. Your review appears in the list."
            onSubmit={(response) => {
              if (response.kind !== 'rating') return
              setNewReview({
                id: 'my-review',
                author: 'You',
                posted: 'Just now',
                rating: response.rating,
                message: response.message,
                ownReview: true,
              })
            }}
            onReset={() => setNewReview(undefined)}
          />
          <GalleryExample>{writeReviewExample}</GalleryExample>
        </section>
      </div>
      <section aria-labelledby="comment-thread-title" className="max-w-3xl space-y-3">
        <h2 id="comment-thread-title" className="typography-subtitle">Comment thread</h2>
        <CommentThread subject={threadSubject} comment={threadComment} initialReplies={threadReplies} replyAuthor="You" />
        <GalleryExample>{commentThreadExample}</GalleryExample>
      </section>
    </div>
  )
}
