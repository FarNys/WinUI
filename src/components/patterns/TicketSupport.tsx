import { cn } from 'cn'
import { useId, useLayoutEffect, useRef, useState, type FormEvent, type Ref } from 'react'
import { Accordion } from '@/components/blocks/Accordion'
import { DataGrid, type DataGridColumn } from '@/components/blocks/DataGrid'
import { Dialog } from '@/components/blocks/Dialog'
import { Select } from '@/components/blocks/Select'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { ticketCategories, ticketStatuses, type NewSupportTicket, type SupportTicket, type TicketStatus } from '@/components/patterns/ticketSupportModel'
import { Avatar } from '@/components/primitives/Avatar'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { InfoBar } from '@/components/primitives/InfoBar'
import { ScrollView } from '@/components/primitives/ScrollView'
import { Surface } from '@/components/primitives/Surface'
import { TextareaBox } from '@/components/primitives/TextareaBox'
import { TextBox } from '@/components/primitives/TextBox'

export type { NewSupportTicket, SupportTicket, TicketMessage, TicketStatus } from '@/components/patterns/ticketSupportModel'

const statusColors = {
  Open: 'brand',
  Waiting: 'warning',
  Resolved: 'success',
} satisfies Record<TicketStatus, BadgeProps['color']>

const ticketDate = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  hour: 'numeric',
  minute: '2-digit',
})

const filterOptions = ['All statuses', ...ticketStatuses] as const
type TicketFilter = (typeof filterOptions)[number]

const filterItems = filterOptions.map((value) => ({ value, label: value }))
const categoryItems = ticketCategories.map((value) => ({ value, label: value }))

function TicketStatusBadge({ status }: { status: TicketStatus }) {
  return <Badge color={statusColors[status]} variant="tint" size="xsmall">{status}</Badge>
}

function useTicketFilters(tickets: readonly SupportTicket[]) {
  const searchRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<TicketFilter>('All statuses')
  const search = query.trim().replace(/^#/, '').toLowerCase()
  const visibleTickets = tickets.filter(({ id, requester, subject, status, category }) => (
    (filter === 'All statuses' || status === filter) &&
    [id, requester, subject, category].some((value) => value.toLowerCase().includes(search))
  ))

  function clearFilters() {
    setQuery('')
    setFilter('All statuses')
    searchRef.current?.focus()
  }

  return { searchRef, query, setQuery, filter, setFilter, visibleTickets, clearFilters }
}

function TicketFilters({ filters, className }: { filters: ReturnType<typeof useTicketFilters>; className?: string }) {
  const { searchRef, query, setQuery, filter, setFilter, visibleTickets } = filters

  return (
    <div className={cn('grid gap-3', className)}>
      <TextBox
        ref={searchRef}
        type="search"
        aria-label="Search tickets"
        placeholder="Search tickets"
        clearLabel="Clear ticket search"
        className="w-full"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Select.Root items={filterItems} value={filter} onValueChange={(value) => setFilter(value ?? 'All statuses')}>
          <Select.Trigger aria-label="Filter by status" className="w-auto min-w-28" />
          <Select.Content>
            {filterItems.map(({ value, label }) => <Select.Item key={value} value={value}>{label}</Select.Item>)}
          </Select.Content>
        </Select.Root>
        <p role="status" className="typography-caption text-TextFillColorSecondary">
          {visibleTickets.length} {visibleTickets.length === 1 ? 'ticket' : 'tickets'}
        </p>
      </div>
    </div>
  )
}

function TicketFilterEmpty({ onClear }: { onClear: () => void }) {
  return (
    <div className="space-y-2 p-4 typography-body">
      <p className="text-TextFillColorSecondary">No tickets match your search and status filter.</p>
      <Button size="small" onClick={onClear}>Clear filters</Button>
    </div>
  )
}

export function TicketQueue({ tickets, selectedId, onSelect, onNewTicket }: {
  tickets: readonly SupportTicket[]
  selectedId: string
  onSelect: (id: string) => void
  onNewTicket: () => void
}) {
  const headingId = useId()
  const filters = useTicketFilters(tickets)
  const { visibleTickets } = filters

  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col">
      <header className="space-y-3 border-b border-CardStrokeColorDefault p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 id={headingId} className="typography-subtitle">Ticket queue</h2>
          <Button size="small" variant="accent" onClick={onNewTicket}>New ticket</Button>
        </div>
        <TicketFilters filters={filters} />
      </header>

      <ScrollView orientation="vertical" aria-label="Tickets" className="max-h-72 @min-[44rem]:max-h-112">
        {visibleTickets.length ? (
          <ul className="space-y-0.5 p-2">
            {visibleTickets.map((ticket) => {
              const selected = ticket.id === selectedId
              return (
                <li key={ticket.id}>
                  <button
                    type="button"
                    aria-current={selected ? 'true' : undefined}
                    onClick={() => onSelect(ticket.id)}
                    className={cn(
                      'relative grid w-full gap-1 rounded-sm py-2 ps-4 pe-2 text-start hover:bg-SubtleFillColorSecondary active:bg-SubtleFillColorTertiary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
                      selected && 'bg-SubtleFillColorSecondary before:absolute before:inset-s-1 before:top-1/2 before:h-6 before:w-0.75 before:-translate-y-1/2 before:rounded-full before:bg-AccentFillColorDefault forced-colors:border forced-colors:border-SystemColorHighlightColor',
                    )}
                  >
                    <span className="flex flex-wrap items-center justify-between gap-x-2 gap-y-1">
                      <span className="typography-caption text-TextFillColorSecondary">#{ticket.id}</span>
                      <TicketStatusBadge status={ticket.status} />
                    </span>
                    <span className="typography-body-strong wrap-anywhere">{ticket.subject}</span>
                    <span className="typography-caption wrap-anywhere text-TextFillColorSecondary">{ticket.requester}</span>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : <TicketFilterEmpty onClear={filters.clearFilters} />}
      </ScrollView>
    </section>
  )
}

export function TicketConversation({ ticket, headingRef, onReply, onStatusChange }: {
  ticket: SupportTicket
  headingRef?: Ref<HTMLHeadingElement>
  onReply: (body: string) => void
  onStatusChange: (status: TicketStatus) => void
}) {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className="flex min-w-0 flex-col bg-CardBackgroundFillColorDefault">
      <header className="space-y-2 border-b border-CardStrokeColorDefault px-4 py-4 sm:px-5">
        <div className="flex flex-wrap items-center gap-2 typography-caption text-TextFillColorSecondary">
          <span>#{ticket.id}</span>
          <span aria-hidden="true">·</span>
          <span>{ticket.category}</span>
          <TicketStatusBadge status={ticket.status} />
        </div>
        <h2 id={headingId} ref={headingRef} tabIndex={-1} className="typography-subtitle wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          {ticket.subject}
        </h2>
        <p className="typography-body wrap-anywhere text-TextFillColorSecondary">Requested by {ticket.requester}</p>
      </header>

      <TicketThread ticket={ticket} onReply={onReply} onStatusChange={onStatusChange} />
    </section>
  )
}

function TicketThread({ ticket, onReply, onStatusChange, scrollHistory = true }: {
  ticket: SupportTicket
  onReply: (body: string) => void
  onStatusChange: (status: TicketStatus) => void
  scrollHistory?: boolean
}) {
  const replyId = useId()
  const historyRef = useRef<HTMLDivElement>(null)
  const replyRef = useRef<HTMLTextAreaElement>(null)
  const [reply, setReply] = useState('')
  const resolved = ticket.status === 'Resolved'

  useLayoutEffect(() => {
    const history = historyRef.current
    if (history) history.scrollTop = history.scrollHeight
    const composer = replyRef.current
    if (!history && composer && composer === document.activeElement) {
      composer.scrollIntoView({ block: 'nearest' })
    }
  }, [ticket.messages.length])

  function sendReply(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = reply.trim()
    if (resolved || !body) return
    replyRef.current?.focus({ preventScroll: true })
    onReply(body)
    setReply('')
  }

  const messages = (
    <div role="log" aria-label="Ticket messages" aria-relevant="additions">
      <ol className="space-y-3">
        {ticket.messages.map(({ author, fromSupport, body, sentAt }, index) => (
          <li key={index} className="flex items-start gap-2 sm:gap-3">
            <Avatar name={author} size="small" aria-hidden="true" />
            <div className={cn(
              'min-w-0 flex-1 rounded-lg border border-CardStrokeColorDefault p-3',
              fromSupport ? 'bg-AccentFillColorDefault/6' : 'bg-LayerFillColorDefault',
            )}>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <strong className="typography-body-strong wrap-anywhere">{author}</strong>
                <time dateTime={sentAt} className="typography-caption text-TextFillColorSecondary">{ticketDate.format(new Date(sentAt))}</time>
              </div>
              <p className="mt-1 whitespace-pre-wrap typography-body wrap-anywhere">{body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )

  return (
    <>
      {scrollHistory ? (
        <ScrollView
          ref={historyRef}
          orientation="vertical"
          aria-label="Conversation history"
          className="max-h-88 min-h-40 flex-1"
          contentClassName="p-4 sm:px-5"
        >
          {messages}
        </ScrollView>
      ) : <div className="p-4 sm:px-5">{messages}</div>}

      <form onSubmit={sendReply} className="space-y-2 border-t border-CardStrokeColorDefault p-4 sm:px-5">
        {!resolved && (
          <>
            <label htmlFor={replyId} className="block typography-body-strong">Reply</label>
            <TextareaBox id={replyId} ref={replyRef} rows={2} maxLength={1200} required placeholder="Write a reply…" className="w-full" value={reply} onChange={(event) => setReply(event.target.value)} />
          </>
        )}
        {resolved && <p className="typography-body text-TextFillColorSecondary">Reopen this ticket to send another reply.</p>}
        <div className="flex flex-wrap items-center justify-end gap-2">
          <Button
            startIcon={resolved ? undefined : <CheckIcon />}
            onClick={() => onStatusChange(resolved ? 'Open' : 'Resolved')}
          >
            {resolved ? 'Reopen ticket' : 'Resolve ticket'}
          </Button>
          {!resolved && <Button type="submit" variant="accent" disabled={!reply.trim()}>Send reply</Button>}
        </div>
      </form>
    </>
  )
}

type TicketViewProps = {
  tickets: readonly SupportTicket[]
  onReply: (id: string, body: string) => void
  onStatusChange: (id: string, status: TicketStatus) => void
}

export function TicketAccordion({ tickets, onReply, onStatusChange }: TicketViewProps) {
  const headingId = useId()
  const filters = useTicketFilters(tickets)
  const { searchRef, visibleTickets } = filters
  const [expanded, setExpanded] = useState<string[]>([])
  const actionTicket = useRef<string>(null)
  const expandedId = expanded[0]

  if (expandedId !== undefined && !visibleTickets.some((ticket) => ticket.id === expandedId)) {
    setExpanded([])
  }

  useLayoutEffect(() => {
    const id = actionTicket.current
    actionTicket.current = null
    if (id && !visibleTickets.some((ticket) => ticket.id === id) && document.activeElement === document.body) {
      searchRef.current?.focus()
    }
  }, [searchRef, visibleTickets])

  return (
    <Surface material="mica" aria-labelledby={headingId} role="region" className="@container min-w-0 rounded-lg border border-CardStrokeColorDefault">
      <header className="space-y-3 border-b border-CardStrokeColorDefault p-4">
        <h2 id={headingId} className="typography-subtitle">Support tickets</h2>
        <TicketFilters filters={filters} className="@min-[32rem]:grid-cols-[minmax(0,1fr)_auto]" />
      </header>

      {visibleTickets.length ? (
        <Accordion.Root value={expanded} onValueChange={setExpanded} className="gap-2 p-3 sm:p-4">
          {visibleTickets.map((ticket) => {
            const latestMessage = ticket.messages.at(-1)

            return (
              <Accordion.Item key={ticket.id} value={ticket.id}>
                <Accordion.Header>
                  <Accordion.Trigger className="px-3 py-3 [&>span:first-child]:grow [&>span:first-child>span]:grow @min-[32rem]:px-4">
                    <span className="grid min-w-0 items-start gap-2 @min-[32rem]:grid-cols-[minmax(0,1fr)_auto]">
                      <span className="flex min-w-0 items-start gap-3">
                        <Avatar name={ticket.requester} size="medium" className="shrink-0" aria-hidden="true" />
                        <span className="grid min-w-0 gap-1">
                          <span className="typography-body-strong wrap-anywhere">{ticket.subject}</span>
                          <span className="typography-caption wrap-anywhere text-TextFillColorSecondary">#{ticket.id} · {ticket.requester} · {ticket.category}</span>
                          {latestMessage && <span className="line-clamp-1 text-TextFillColorSecondary">{latestMessage.body}</span>}
                        </span>
                      </span>
                      <span className="ms-11 justify-self-start @min-[32rem]:ms-0">
                        <TicketStatusBadge status={ticket.status} />
                      </span>
                    </span>
                  </Accordion.Trigger>
                </Accordion.Header>
                <Accordion.Panel>
                  <TicketThread
                    ticket={ticket}
                    scrollHistory={false}
                    onReply={(body) => {
                      actionTicket.current = ticket.id
                      onReply(ticket.id, body)
                    }}
                    onStatusChange={(status) => {
                      actionTicket.current = ticket.id
                      onStatusChange(ticket.id, status)
                    }}
                  />
                </Accordion.Panel>
              </Accordion.Item>
            )
          })}
        </Accordion.Root>
      ) : <TicketFilterEmpty onClear={filters.clearFilters} />}
    </Surface>
  )
}

function latestTicketActivity(ticket: SupportTicket) {
  const sentAt = ticket.messages.at(-1)?.sentAt
  return sentAt ? Date.parse(sentAt) : 0
}

export function TicketTable({ tickets, onReply, onStatusChange }: TicketViewProps) {
  const id = useId()
  const filters = useTicketFilters(tickets)
  const [newestFirst, setNewestFirst] = useState(true)
  const [ticketId, setTicketId] = useState<string>()
  const [dialogOpen, setDialogOpen] = useState(false)
  const selected = tickets.find((ticket) => ticket.id === ticketId)
  const rows = [...filters.visibleTickets].sort((a, b) => (
    newestFirst ? latestTicketActivity(b) - latestTicketActivity(a) : latestTicketActivity(a) - latestTicketActivity(b)
  ))

  const columns = [
    {
      columnId: 'subject',
      header: 'Ticket',
      width: '40%',
      renderCell: (ticket) => (
        <div className="min-w-36 space-y-0.5">
          <Button
            id={`${id}-${ticket.id}`}
            size="small"
            variant="subtle"
            className="-ms-1.5 px-1.5 text-start typography-body-strong underline-offset-2 [--button-text:var(--color-AccentTextFillColorPrimary)] hover:underline"
            aria-haspopup="dialog"
            onClick={() => {
              setTicketId(ticket.id)
              setDialogOpen(true)
            }}
          >
            {ticket.subject}
          </Button>
          <p className="typography-caption wrap-anywhere text-TextFillColorSecondary">#{ticket.id}</p>
        </div>
      ),
    },
    { columnId: 'requester', header: 'Requester', renderCell: ({ requester }) => <span className="wrap-anywhere">{requester}</span> },
    { columnId: 'category', header: 'Category' },
    { columnId: 'status', header: 'Status', renderCell: ({ status }) => <TicketStatusBadge status={status} /> },
    {
      columnId: 'updated',
      header: (
        <Button size="small" variant="subtle" className="-ms-2 whitespace-nowrap" aria-label="Sort by last update"
          endIcon={<ArrowUpIcon className={cn(newestFirst && 'rotate-180')} />} onClick={() => setNewestFirst((current) => !current)}>
          Updated
        </Button>
      ),
      sortDirection: newestFirst ? 'descending' : 'ascending',
      renderCell: (ticket) => {
        const sentAt = ticket.messages.at(-1)?.sentAt
        return sentAt ? <time dateTime={sentAt} className="whitespace-nowrap">{ticketDate.format(new Date(sentAt))}</time> : '—'
      },
    },
  ] satisfies readonly DataGridColumn<SupportTicket>[]

  return (
    <Dialog.Root open={dialogOpen && Boolean(selected)} onOpenChange={setDialogOpen}>
      <Surface material="mica" aria-labelledby={`${id}-heading`} role="region" className="@container min-w-0 space-y-4 rounded-lg border border-CardStrokeColorDefault p-4">
        <h2 id={`${id}-heading`} className="typography-subtitle">Support tickets</h2>
        <TicketFilters filters={filters} className="@min-[32rem]:grid-cols-[minmax(0,1fr)_auto]" />
        <DataGrid
          compact
          aria-label="Support tickets table"
          tableData={rows}
          tableHeader={columns}
          emptyComponent={<TicketFilterEmpty onClear={filters.clearFilters} />}
        />
      </Surface>

      {selected && (
        <Dialog.Content finalFocus={() => document.getElementById(`${id}-${selected.id}`) ?? filters.searchRef.current}>
          <Dialog.Body title={selected.subject} description={`#${selected.id} · ${selected.requester} · ${selected.category}`} closeLabel="Close ticket details">
            <TicketStatusBadge status={selected.status} />
            <TicketThread
              key={selected.id}
              ticket={selected}
              scrollHistory={false}
              onReply={(body) => onReply(selected.id, body)}
              onStatusChange={(status) => onStatusChange(selected.id, status)}
            />
          </Dialog.Body>
        </Dialog.Content>
      )}
    </Dialog.Root>
  )
}

const emptyTicket: NewSupportTicket = {
  requester: '',
  category: 'Account access',
  subject: '',
  description: '',
}

export function NewTicketForm({ requesterRef, createdId, onCreate, onViewTicket }: {
  requesterRef?: Ref<HTMLInputElement>
  createdId?: string
  onCreate: (ticket: NewSupportTicket) => void
  onViewTicket: (id: string) => void
}) {
  const id = useId()
  const [draft, setDraft] = useState(emptyTicket)
  const viewTicketRef = useRef<HTMLButtonElement>(null)
  const requester = draft.requester.trim()
  const subject = draft.subject.trim()
  const description = draft.description.trim()
  const canSubmit = Boolean(requester && subject && description)

  useLayoutEffect(() => {
    if (createdId) viewTicketRef.current?.focus()
  }, [createdId])

  function createTicket(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!canSubmit) return
    onCreate({ requester, subject, description, category: draft.category })
    setDraft(emptyTicket)
  }

  return (
    <form onSubmit={createTicket} aria-labelledby={`${id}-heading`} className="space-y-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4 sm:p-5">
      <div>
        <h2 id={`${id}-heading`} className="typography-subtitle">Create a support ticket</h2>
        <p className="mt-1 typography-body text-TextFillColorSecondary">Log a new request and add it to the queue.</p>
      </div>

      <div className="grid gap-3 @min-[36rem]:grid-cols-2">
        <div className="min-w-0 space-y-1">
          <label htmlFor={`${id}-requester`} className="block typography-body-strong">Requester *</label>
          <TextBox id={`${id}-requester`} ref={requesterRef} required maxLength={80} className="w-full" value={draft.requester} onChange={(event) => setDraft({ ...draft, requester: event.target.value })} />
        </div>
        <div className="min-w-0 space-y-1">
          <Select.Root items={categoryItems} value={draft.category} onValueChange={(category) => setDraft({ ...draft, category: category ?? emptyTicket.category })}>
            <Select.Label className="typography-body-strong">Category</Select.Label>
            <Select.Trigger />
            <Select.Content>
              {categoryItems.map(({ value, label }) => <Select.Item key={value} value={value}>{label}</Select.Item>)}
            </Select.Content>
          </Select.Root>
        </div>
      </div>
      <div className="space-y-1">
        <label htmlFor={`${id}-subject`} className="block typography-body-strong">Subject *</label>
        <TextBox id={`${id}-subject`} required maxLength={100} placeholder="Summarize the request" className="w-full" value={draft.subject} onChange={(event) => setDraft({ ...draft, subject: event.target.value })} />
      </div>
      <div className="space-y-1">
        <label htmlFor={`${id}-description`} className="block typography-body-strong">Description *</label>
        <TextareaBox id={`${id}-description`} required rows={3} maxLength={1200} placeholder="Describe what happened and what you expected." className="w-full" value={draft.description} onChange={(event) => setDraft({ ...draft, description: event.target.value })} />
      </div>
      <div className="flex justify-end">
        <Button type="submit" variant="accent" disabled={!canSubmit}>Create ticket</Button>
      </div>
      <InfoBar
        open={Boolean(createdId)}
        severity="success"
        message={createdId && `Ticket #${createdId} was added to the queue.`}
        closable={false}
        action={createdId && <Button ref={viewTicketRef} size="small" onClick={() => onViewTicket(createdId)}>View ticket</Button>}
      />
    </form>
  )
}
