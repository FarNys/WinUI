import { ChatLayout } from '@/components/patterns/ChatLayout'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { chatLayoutExample, chatLayoutSamples, chatLayoutSources } from './chatLayoutPageData'

export function ChatLayoutPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Chat Layout"
        description="Send a message or receive a sample to try three chat layouts. Messages stay in the preview until you leave the page."
        sources={chatLayoutSources}
      />
      <div className="@container">
        <div className="grid gap-x-4 gap-y-8 @min-[44rem]:grid-cols-2">
          {chatLayoutSamples.map(({ variant, title, description, conversations, previewReplies }) => (
            <section
              key={variant}
              aria-labelledby={`${variant}-chat-title`}
              className={variant === 'inbox' ? 'flex min-w-0 flex-col gap-3 @min-[44rem]:col-span-2' : 'flex min-w-0 flex-col gap-3'}
            >
              <div className="grow">
                <h2 id={`${variant}-chat-title`} className="typography-subtitle">{title}</h2>
                <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
              </div>
              <ChatLayout variant={variant} conversations={conversations} previewReplies={previewReplies} />
            </section>
          ))}
        </div>
      </div>
      <GalleryExample>{chatLayoutExample}</GalleryExample>
    </div>
  )
}
