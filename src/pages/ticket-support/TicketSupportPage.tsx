import { useLayoutEffect, useRef, useState } from 'react'
import { NewTicketForm, TicketConversation, TicketQueue, type NewSupportTicket, type SupportTicket } from '@/components/patterns/TicketSupport'
import { Surface } from '@/components/primitives/Surface'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { sampleTickets, ticketSupportExample, ticketSupportSources } from './ticketSupportPageData'

export function TicketSupportPage() {
  const [tickets, setTickets] = useState<readonly SupportTicket[]>(sampleTickets)
  const [selectedId, setSelectedId] = useState(sampleTickets[0].id)
  const [createdId, setCreatedId] = useState<string>()
  const nextTicketNumber = useRef(Number(sampleTickets[0].id.slice(3)) + 1)
  const requesterRef = useRef<HTMLInputElement>(null)
  const conversationRef = useRef<HTMLHeadingElement>(null)
  const focusConversation = useRef(false)
  const selected = tickets.find(({ id }) => id === selectedId) ?? tickets[0]

  useLayoutEffect(() => {
    if (!focusConversation.current) return
    focusConversation.current = false
    conversationRef.current?.focus()
  }, [selectedId])

  function viewTicket(id: string) {
    if (selectedId === id) {
      conversationRef.current?.focus()
      return
    }

    focusConversation.current = true
    setSelectedId(id)
  }

  function addTicket({ subject, requester, category, description }: NewSupportTicket) {
    const id = `TK-${nextTicketNumber.current++}`
    const ticket: SupportTicket = {
      id,
      subject,
      requester,
      category,
      status: 'Open',
      messages: [{ author: requester, body: description, sentAt: new Date().toISOString() }],
    }
    setTickets((current) => [ticket, ...current])
    setSelectedId(id)
    setCreatedId(id)
  }

  function replyToTicket(body: string) {
    const message = { author: 'Support team', fromSupport: true, body, sentAt: new Date().toISOString() }
    setTickets((current) => current.map((ticket) => (
      ticket.id === selected.id && ticket.status !== 'Resolved'
        ? { ...ticket, status: 'Waiting', messages: [...ticket.messages, message] }
        : ticket
    )))
  }

  return (
    <div className="@container space-y-6">
      <GalleryHeader
        title="Ticket Support"
        description="Find a support request, reply to the customer, or open a new ticket. Try the full workflow with sample data in this gallery."
        sources={ticketSupportSources}
      />

      <Surface
        material="mica"
        className="grid min-w-0 overflow-clip rounded-lg border border-CardStrokeColorDefault @min-[44rem]:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]"
      >
        <TicketQueue
          tickets={tickets}
          selectedId={selected.id}
          onSelect={viewTicket}
          onNewTicket={() => requesterRef.current?.focus()}
        />
        <div className="grid min-w-0 border-t border-CardStrokeColorDefault @min-[44rem]:border-s @min-[44rem]:border-t-0">
          <TicketConversation
            key={selected.id}
            ticket={selected}
            headingRef={conversationRef}
            onReply={replyToTicket}
            onStatusChange={(status) => setTickets((current) => (
              current.map((ticket) => ticket.id === selected.id ? { ...ticket, status } : ticket)
            ))}
          />
        </div>
      </Surface>

      <NewTicketForm requesterRef={requesterRef} createdId={createdId} onCreate={addTicket} onViewTicket={viewTicket} />

      <GalleryExample>{ticketSupportExample}</GalleryExample>
    </div>
  )
}
