import { useLayoutEffect, useRef, useState } from 'react'
import { Tab } from '@/components/blocks/Tab'
import { NewTicketForm, TicketAccordion, TicketConversation, TicketQueue, TicketTable, type NewSupportTicket, type SupportTicket, type TicketStatus } from '@/components/patterns/TicketSupport'
import { Surface } from '@/components/primitives/Surface'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { sampleTickets, ticketAccordionExample, ticketSupportExample, ticketSupportSources, ticketTableExample } from './ticketSupportPageData'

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

  function replyToTicket(id: string, body: string) {
    const message = { author: 'Support team', fromSupport: true, body, sentAt: new Date().toISOString() }
    setTickets((current) => current.map((ticket) => (
      ticket.id === id && ticket.status !== 'Resolved'
        ? { ...ticket, status: 'Waiting', messages: [...ticket.messages, message] }
        : ticket
    )))
  }

  function setTicketStatus(id: string, status: TicketStatus) {
    setTickets((current) => current.map((ticket) => ticket.id === id ? { ...ticket, status } : ticket))
  }

  return (
    <div className="@container space-y-6">
      <GalleryHeader
        title="Ticket Support"
        description="Browse, reply to, and resolve the same support tickets in a queue, an expandable list, or a sortable table."
        sources={ticketSupportSources}
      />

      <Tab.Root defaultValue="queue">
        <Tab.List aria-label="Ticket support examples" className="border-b border-CardStrokeColorDefault @max-[24rem]:[&>[role=tab]]:px-2">
          <Tab.Item value="queue">Queue</Tab.Item>
          <Tab.Item value="accordion">Expandable list</Tab.Item>
          <Tab.Item value="table">Table</Tab.Item>
        </Tab.List>

        <Tab.Panel value="queue" keepMounted className="space-y-6">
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
                onReply={(body) => replyToTicket(selected.id, body)}
                onStatusChange={(status) => setTicketStatus(selected.id, status)}
              />
            </div>
          </Surface>

          <NewTicketForm requesterRef={requesterRef} createdId={createdId} onCreate={addTicket} onViewTicket={viewTicket} />

          <GalleryExample>{ticketSupportExample}</GalleryExample>
        </Tab.Panel>

        <Tab.Panel value="accordion" keepMounted className="space-y-4">
          <TicketAccordion tickets={tickets} onReply={replyToTicket} onStatusChange={setTicketStatus} />
          <GalleryExample>{ticketAccordionExample}</GalleryExample>
        </Tab.Panel>

        <Tab.Panel value="table" keepMounted className="space-y-4">
          <TicketTable tickets={tickets} onReply={replyToTicket} onStatusChange={setTicketStatus} />
          <GalleryExample>{ticketTableExample}</GalleryExample>
        </Tab.Panel>
      </Tab.Root>
    </div>
  )
}
