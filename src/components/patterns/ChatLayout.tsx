import { cn } from 'cn'
import { useId, useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { Avatar } from '@/components/primitives/Avatar'
import { Button } from '@/components/primitives/Button'
import { InfoBadge } from '@/components/primitives/InfoBadge'
import { ScrollView } from '@/components/primitives/ScrollView'
import { TextBox } from '@/components/primitives/TextBox'

export type ChatMessage = {
  id: string
  author: string
  text: string
  time: string
  own?: boolean
}

export type ChatConversation = {
  id: string
  title: string
  subtitle: string
  initials?: string
  unread?: number
  messages: readonly ChatMessage[]
}

type ChatLayoutProps = {
  variant?: 'direct' | 'inbox' | 'channel'
  conversations: readonly [ChatConversation, ...ChatConversation[]]
}

const messageTime = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' })

function Message({ message, channel }: { message: ChatMessage; channel: boolean }) {
  const { author, text, time, own } = message

  if (channel) {
    return (
      <li className="flex items-start gap-3">
        <Avatar aria-hidden="true" size="medium" name={author} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="typography-body-strong">{author}</span>
            <span className="typography-caption text-TextFillColorSecondary">{time}</span>
          </div>
          <p className="mt-0.5 whitespace-pre-wrap wrap-anywhere typography-body">{text}</p>
        </div>
      </li>
    )
  }

  return (
    <li className={cn('flex flex-col gap-1', own ? 'items-end' : 'items-start')}>
      <div className="max-w-[90%] typography-caption text-TextFillColorSecondary">
        {author} <span aria-hidden="true">·</span> {time}
      </div>
      <p className={cn(
        'max-w-[90%] rounded-lg border px-3 py-2 whitespace-pre-wrap wrap-anywhere typography-body @min-[40rem]/chat:max-w-[82%]',
        own
          ? 'rounded-br-sm border-AccentFillColorDefault/20 bg-AccentFillColorDefault/10'
          : 'rounded-bl-sm border-CardStrokeColorDefault bg-ControlFillColorDefault',
      )}>
        {text}
      </p>
    </li>
  )
}

export function ChatLayout({ variant = 'direct', conversations }: ChatLayoutProps) {
  const inbox = variant === 'inbox'
  const channel = variant === 'channel'
  const headingId = useId()
  const [selectedId, setSelectedId] = useState(conversations[0].id)
  const [conversationOpen, setConversationOpen] = useState(false)
  const [readIds, setReadIds] = useState([conversations[0].id])
  const [query, setQuery] = useState('')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [sentMessages, setSentMessages] = useState<Record<string, ChatMessage[]>>({})
  const listRef = useRef<HTMLDivElement>(null)
  const historyRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const composerRef = useRef<HTMLInputElement>(null)
  const focusAfterNavigation = useRef<'list' | 'conversation' | null>(null)
  const active = inbox ? (conversations.find(({ id }) => id === selectedId) ?? conversations[0]) : conversations[0]
  const sent = sentMessages[active.id]
  const draft = drafts[active.id] ?? ''
  const matches = conversations.filter(({ title }) => title.toLowerCase().includes(query.trim().toLowerCase()))

  useLayoutEffect(() => {
    const history = historyRef.current
    if (history) history.scrollTop = history.scrollHeight
  }, [active, sent, conversationOpen])

  useLayoutEffect(() => {
    if (focusAfterNavigation.current === 'conversation' && backRef.current?.getClientRects().length) {
      backRef.current.focus()
    }
    if (focusAfterNavigation.current === 'list') {
      const selected = listRef.current?.querySelector<HTMLButtonElement>('[aria-pressed="true"]')
      const target = selected ?? searchRef.current
      target?.focus()
    }
    focusAfterNavigation.current = null
  }, [active.id, conversationOpen])

  function openConversation(id: string) {
    focusAfterNavigation.current = 'conversation'
    setSelectedId(id)
    setConversationOpen(true)
    setReadIds((previous) => previous.includes(id) ? previous : [...previous, id])
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    const time = messageTime.format(new Date())
    setSentMessages((previous) => {
      const messages = previous[active.id] ?? []
      return {
        ...previous,
        [active.id]: [...messages, { id: String(messages.length), author: 'You', time, text, own: true }],
      }
    })
    setDrafts((previous) => ({ ...previous, [active.id]: '' }))
    composerRef.current?.focus()
  }

  return (
    <div className="@container/chat rounded-lg border border-CardStrokeColorDefaultSolid bg-SolidBackgroundFillColorQuarternary">
      <div className={cn('flex h-[27rem] min-w-0', inbox && '@min-[40rem]/chat:h-[28rem]')}>
        {inbox && (
          <div className={cn(
            'min-w-0 flex-1 flex-col rounded-l-lg bg-SolidBackgroundFillColorTertiary @min-[40rem]/chat:flex @min-[40rem]/chat:w-60 @min-[40rem]/chat:flex-none @min-[40rem]/chat:border-r @min-[40rem]/chat:border-DividerStrokeColorDefault',
            conversationOpen ? 'hidden' : 'flex',
          )}>
            <div className="space-y-2 px-4 pt-4 pb-2">
              <h3 className="typography-body-large font-semibold">Conversations</h3>
              <TextBox
                ref={searchRef}
                type="search"
                aria-label="Find a conversation"
                placeholder="Find a conversation"
                value={query}
                onChange={(event) => setQuery(event.currentTarget.value)}
              />
            </div>
            <ScrollView ref={listRef} orientation="vertical" aria-label="Conversation list" className="flex-1">
              {matches.length === 0 ? (
                <p role="status" className="p-4 typography-body text-TextFillColorSecondary">No conversations found.</p>
              ) : (
                <ul className="space-y-1 px-2 py-2">
                  {matches.map(({ id, title, initials, unread, messages }) => {
                    const latest = sentMessages[id]?.at(-1) ?? messages.at(-1)
                    const unreadCount = readIds.includes(id) ? 0 : (unread ?? 0)
                    return (
                      <li key={id}>
                        <button
                          type="button"
                          aria-pressed={id === active.id}
                          onClick={() => openConversation(id)}
                          className="relative flex w-full items-center gap-2 rounded-md p-2 text-start hover:bg-SubtleFillColorSecondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:bg-SubtleFillColorTertiary aria-pressed:bg-ControlAltFillColorTertiary aria-pressed:before:absolute aria-pressed:before:inset-s-0 aria-pressed:before:h-4 aria-pressed:before:w-0.75 aria-pressed:before:rounded-full aria-pressed:before:bg-AccentFillColorDefault"
                        >
                          <Avatar aria-hidden="true" name={title} initials={initials} />
                          <span className="min-w-0 flex-1">
                            <span className="block truncate typography-body-strong">{title}</span>
                            <span className="block truncate typography-caption text-TextFillColorSecondary">{latest?.text ?? 'No messages yet'}</span>
                          </span>
                          {unreadCount > 0 && <InfoBadge value={unreadCount} aria-label={`${unreadCount} unread`} />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              )}
            </ScrollView>
          </div>
        )}
        <div className={cn('min-w-0 flex-1 flex-col', inbox && !conversationOpen ? 'hidden @min-[40rem]/chat:flex' : 'flex')}>
          <div className="flex min-w-0 items-center gap-3 border-b border-DividerStrokeColorDefault px-4 py-3">
            {inbox && (
              <Button
                ref={backRef}
                variant="subtle"
                aria-label="Back to conversations"
                className="shrink-0 @min-[40rem]/chat:hidden"
                onClick={() => {
                  focusAfterNavigation.current = 'list'
                  setConversationOpen(false)
                }}
              >
                Back
              </Button>
            )}
            <Avatar
              aria-hidden="true"
              name={active.title}
              initials={active.initials}
              shape={channel ? 'rounded' : 'circular'}
              size="large"
              className="border-AccentFillColorDefault/15 bg-AccentFillColorDefault/10 text-AccentTextFillColorPrimary"
            />
            <div className="min-w-0">
              <h3 id={headingId} className="truncate typography-body-strong">{active.title}</h3>
              <p className="truncate typography-caption text-TextFillColorSecondary">{active.subtitle}</p>
            </div>
          </div>
          <ScrollView ref={historyRef} orientation="vertical" aria-label={`Messages in ${active.title}`} className="flex-1">
            <div role="log" aria-labelledby={headingId} key={active.id} className="px-4 py-4">
              <div className="mb-4 flex items-center gap-3 typography-caption text-TextFillColorSecondary before:h-px before:flex-1 before:bg-DividerStrokeColorDefault after:h-px after:flex-1 after:bg-DividerStrokeColorDefault">
                Today
              </div>
              <ol className={channel ? 'space-y-4' : 'space-y-3'}>
                {active.messages.map((message) => (
                  <Message key={message.id} message={message} channel={channel} />
                ))}
                {sent?.map((message) => <Message key={message.id} message={message} channel={channel} />)}
              </ol>
            </div>
          </ScrollView>
          <form onSubmit={sendMessage} aria-label={`Compose for ${active.title}`} className="flex gap-2 rounded-b-lg border-t border-DividerStrokeColorDefault bg-SolidBackgroundFillColorTertiary px-4 py-3">
            <TextBox
              ref={composerRef}
              aria-label="Message"
              placeholder={channel ? 'Message the channel' : 'Write a message'}
              className="min-w-0 flex-1"
              value={draft}
              onChange={(event) => {
                const value = event.currentTarget.value
                setDrafts((previous) => ({ ...previous, [active.id]: value }))
              }}
            />
            <Button type="submit" variant="accent" disabled={!draft.trim()} className="shrink-0">Send</Button>
          </form>
        </div>
      </div>
    </div>
  )
}
