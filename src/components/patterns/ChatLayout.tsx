import { useDirection } from '@base-ui/react/direction-provider'
import { cn } from 'cn'
import { motion, useReducedMotion, type Transition } from 'motion/react'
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
  previewReplies?: Readonly<Record<string, readonly Pick<ChatMessage, 'author' | 'text'>[]>>
}

type ThreadActivity = {
  added: ChatMessage[]
  unread: number
  lastActivity: number
}

const messageTime = new Intl.DateTimeFormat('en', { hour: 'numeric', minute: '2-digit' })
const messageEntrance: Transition = {
  type: 'tween',
  duration: 0.167,
  ease: [0, 0, 0, 1],
  opacity: { duration: 0.083, ease: 'linear' },
}
const reorderTransition: Transition = { type: 'tween', duration: 0.167, ease: [0.55, 0.55, 0, 1] }
const MotionScrollView = motion.create(ScrollView)

function Message({ message, channel }: { message: ChatMessage; channel: boolean }) {
  const { author, text, time, own } = message

  if (channel) {
    return (
      <>
        <Avatar aria-hidden="true" size="medium" name={author} />
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-x-2">
            <span className="typography-body-strong">{author}</span>
            <span className="typography-caption text-TextFillColorSecondary">{time}</span>
          </div>
          <p className="mt-0.5 whitespace-pre-wrap wrap-anywhere typography-body">{text}</p>
        </div>
      </>
    )
  }

  return (
    <>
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
    </>
  )
}

function MessageList({ seed, added, channel, reduceMotion }: {
  seed: readonly ChatMessage[]
  added?: readonly ChatMessage[]
  channel: boolean
  reduceMotion: boolean
}) {
  const [existingCount] = useState(added?.length ?? 0)
  const direction = useDirection()

  return (
    <ol className={channel ? 'space-y-4' : 'space-y-3'}>
      {[...seed, ...(added ?? [])].map((message, index) => {
        const animate = !reduceMotion && index >= seed.length + existingCount
        const offset = channel ? {} : message.own ? { y: 6 } : { x: direction === 'rtl' ? 6 : -6 }
        return (
          <motion.li
            key={index < seed.length ? `seed-${message.id}` : `new-${message.id}`}
            className={channel ? 'flex items-start gap-3' : cn('flex flex-col gap-1', message.own ? 'items-end' : 'items-start')}
            initial={animate ? { opacity: 0, ...offset } : false}
            animate={animate ? { opacity: 1, x: 0, y: 0 } : undefined}
            transition={messageEntrance}
          >
            <Message message={message} channel={channel} />
          </motion.li>
        )
      })}
    </ol>
  )
}

export function ChatLayout({ variant = 'direct', conversations, previewReplies }: ChatLayoutProps) {
  const inbox = variant === 'inbox'
  const channel = variant === 'channel'
  const reduceMotion = Boolean(useReducedMotion())
  const headingId = useId()
  const [selectedId, setSelectedId] = useState(conversations[0].id)
  const [conversationOpen, setConversationOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [drafts, setDrafts] = useState<Record<string, string>>({})
  const [activity, setActivity] = useState<{ sequence: number; threads: Record<string, ThreadActivity> }>({
    sequence: 0,
    threads: {},
  })
  const listRef = useRef<HTMLDivElement>(null)
  const historyRef = useRef<HTMLDivElement>(null)
  const backRef = useRef<HTMLButtonElement>(null)
  const searchRef = useRef<HTMLInputElement>(null)
  const composerRef = useRef<HTMLInputElement>(null)
  const focusAfterNavigation = useRef<'list' | 'conversation' | null>(null)
  const followLatest = useRef(true)
  const active = inbox ? (conversations.find(({ id }) => id === selectedId) ?? conversations[0]) : conversations[0]
  const added = activity.threads[active.id]?.added
  const latest = added?.at(-1)
  const draft = drafts[active.id] ?? ''
  const ordered = conversations.toSorted((a, b) => (
    (activity.threads[b.id]?.lastActivity ?? 0) - (activity.threads[a.id]?.lastActivity ?? 0)
  ))
  const matches = ordered.filter(({ title }) => title.toLowerCase().includes(query.trim().toLowerCase()))
  const previewTarget = inbox
    ? (matches.findLast(({ id }) => id !== active.id && previewReplies?.[id]?.length) ?? active)
    : active
  const replies = previewReplies?.[previewTarget.id]

  useLayoutEffect(() => {
    const history = historyRef.current
    if (history) history.scrollTop = history.scrollHeight
    followLatest.current = true
  }, [active.id, conversationOpen])

  useLayoutEffect(() => {
    const history = historyRef.current
    if (history && latest && (latest.own || followLatest.current)) {
      history.scrollTop = history.scrollHeight
      followLatest.current = true
    }
  }, [latest])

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

  function initialThread(conversation: ChatConversation): ThreadActivity {
    return {
      added: [],
      unread: conversation.id === conversations[0].id ? 0 : (conversation.unread ?? 0),
      lastActivity: 0,
    }
  }

  function openConversation(conversation: ChatConversation) {
    const { id } = conversation
    focusAfterNavigation.current = 'conversation'
    setSelectedId(id)
    setConversationOpen(true)
    setActivity((previous) => {
      const thread = previous.threads[id] ?? initialThread(conversation)
      return thread.unread ? {
        ...previous,
        threads: { ...previous.threads, [id]: { ...thread, unread: 0 } },
      } : previous
    })
  }

  function appendMessage(conversation: ChatConversation, message: Omit<ChatMessage, 'id' | 'time'>, unread: boolean) {
    const time = messageTime.format(new Date())
    setActivity((previous) => {
      const sequence = previous.sequence + 1
      const { id } = conversation
      const thread = previous.threads[id] ?? initialThread(conversation)
      return {
        sequence,
        threads: {
          ...previous.threads,
          [id]: {
            added: [...thread.added, { ...message, id: String(sequence), time }],
            unread: thread.unread + Number(unread),
            lastActivity: sequence,
          },
        },
      }
    })
  }

  function receivePreviewMessage() {
    if (!replies?.length) return
    const received = activity.threads[previewTarget.id]?.added.filter((message) => !message.own).length ?? 0
    const visible = previewTarget.id === active.id && Boolean(historyRef.current?.getClientRects().length)
    appendMessage(previewTarget, replies[received % replies.length], inbox && !visible)
  }

  function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const text = draft.trim()
    if (!text) return

    appendMessage(active, { author: 'You', text, own: true }, false)
    setDrafts((previous) => ({ ...previous, [active.id]: '' }))
    composerRef.current?.focus()
  }

  return (
    <div className="space-y-3">
      {Boolean(replies?.length) && (
        <Button
          variant="standard"
          size="small"
          aria-label={`Receive sample message in ${previewTarget.title}`}
          onClick={receivePreviewMessage}
        >
          Receive sample message
        </Button>
      )}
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
              <MotionScrollView ref={listRef} layoutScroll orientation="vertical" aria-label="Conversation list" className="flex-1">
                {matches.length === 0 ? (
                  <p role="status" className="p-4 typography-body text-TextFillColorSecondary">No conversations found.</p>
                ) : (
                  <ul className="space-y-1 px-2 py-2">
                    {matches.map((conversation) => {
                      const { id, title, initials, messages } = conversation
                      const thread = activity.threads[id] ?? initialThread(conversation)
                      const lastMessage = thread.added.at(-1) ?? messages.at(-1)
                      return (
                        <motion.li
                          key={id}
                          layout={reduceMotion ? false : 'position'}
                          layoutDependency={activity.sequence}
                          transition={{ layout: reorderTransition }}
                        >
                          <button
                            type="button"
                            aria-pressed={id === active.id}
                            onClick={() => openConversation(conversation)}
                            className="relative flex w-full items-center gap-2 rounded-md p-2 text-start hover:bg-SubtleFillColorSecondary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:bg-SubtleFillColorTertiary aria-pressed:bg-ControlAltFillColorTertiary aria-pressed:before:absolute aria-pressed:before:inset-s-0 aria-pressed:before:h-4 aria-pressed:before:w-0.75 aria-pressed:before:rounded-full aria-pressed:before:bg-AccentFillColorDefault"
                          >
                            <Avatar aria-hidden="true" name={title} initials={initials} />
                            <span className="min-w-0 flex-1">
                              <span className="block truncate typography-body-strong">{title}</span>
                              <span className="block truncate typography-caption text-TextFillColorSecondary">{lastMessage?.text ?? 'No messages yet'}</span>
                            </span>
                            {thread.unread > 0 && <InfoBadge value={thread.unread} aria-label={`${thread.unread} unread`} />}
                          </button>
                        </motion.li>
                      )
                    })}
                  </ul>
                )}
              </MotionScrollView>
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
            <ScrollView
              ref={historyRef}
              orientation="vertical"
              aria-label={`Messages in ${active.title}`}
              className="flex-1"
              onScroll={(event) => {
                const { scrollHeight, scrollTop, clientHeight } = event.currentTarget
                followLatest.current = scrollHeight - scrollTop - clientHeight <= 12
              }}
            >
              <div role="log" aria-labelledby={headingId} key={active.id} className="px-4 py-4">
                <div className="mb-4 flex items-center gap-3 typography-caption text-TextFillColorSecondary before:h-px before:flex-1 before:bg-DividerStrokeColorDefault after:h-px after:flex-1 after:bg-DividerStrokeColorDefault">
                  Today
                </div>
                <MessageList seed={active.messages} added={added} channel={channel} reduceMotion={reduceMotion} />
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
    </div>
  )
}
