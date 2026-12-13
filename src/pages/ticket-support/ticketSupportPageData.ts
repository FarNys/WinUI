import type { SupportTicket } from '@/components/patterns/TicketSupport'

export const ticketSupportSources = [
  { label: 'Windows list/details pattern', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details' },
  { label: 'Windows Expander', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/expander' },
  { label: 'Windows TableView', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/table-view' },
  { label: 'Windows form guidelines', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/forms' },
]

export const sampleTickets: readonly SupportTicket[] = [
  {
    id: 'TK-1048',
    subject: 'Unable to export a monthly report',
    requester: 'Maya Chen',
    category: 'Technical issue',
    status: 'Open',
    messages: [
      {
        author: 'Maya Chen',
        body: 'The November activity report opens normally, but exporting it as a PDF gets stuck at 75%. I can still download the CSV.',
        sentAt: '2026-12-08T09:18:00+03:30',
      },
      {
        author: 'Nina from Support',
        fromSupport: true,
        body: 'Thanks, Maya. I’m checking the PDF export. Does it also stall if you turn off “Include charts” before exporting?',
        sentAt: '2026-12-08T09:36:00+03:30',
      },
      {
        author: 'Maya Chen',
        body: 'The export works without charts. With charts turned back on, it stalls again.',
        sentAt: '2026-12-08T09:41:00+03:30',
      },
    ],
  },
  {
    id: 'TK-1047',
    subject: 'Update the billing contact',
    requester: 'Noah Williams',
    category: 'Billing',
    status: 'Waiting',
    messages: [
      { author: 'Noah Williams', body: 'Can our invoices go directly to the finance team starting next month?', sentAt: '2026-12-08T08:12:00+03:30' },
      { author: 'Nina from Support', fromSupport: true, body: 'Yes. What email address should we use for the new billing contact?', sentAt: '2026-12-08T08:30:00+03:30' },
    ],
  },
  {
    id: 'TK-1046',
    subject: 'Workspace invitation expired',
    requester: 'Priya Shah',
    category: 'Account access',
    status: 'Open',
    messages: [
      { author: 'Priya Shah', body: 'My invitation expired before I could join the Design Ops workspace. Could you send me a fresh link?', sentAt: '2026-12-07T16:48:00+03:30' },
    ],
  },
  {
    id: 'TK-1045',
    subject: 'Desktop notifications arrive twice',
    requester: 'Alex Morgan',
    category: 'Technical issue',
    status: 'Resolved',
    messages: [
      { author: 'Alex Morgan', body: 'I get two notifications for every workspace mention on my desktop.', sentAt: '2026-12-07T14:12:00+03:30' },
      { author: 'Nina from Support', fromSupport: true, body: 'The latest desktop update fixes duplicate mention notifications. Thanks for confirming the fix after updating.', sentAt: '2026-12-07T15:22:00+03:30' },
    ],
  },
  {
    id: 'TK-1044',
    subject: 'Find my November invoice',
    requester: 'Sofia Rivera',
    category: 'Billing',
    status: 'Resolved',
    messages: [
      { author: 'Sofia Rivera', body: 'I need a copy of the November invoice for our expense report.', sentAt: '2026-12-07T12:06:00+03:30' },
      { author: 'Nina from Support', fromSupport: true, body: 'The invoice is available under Billing → Invoices. Select November, then choose Download PDF.', sentAt: '2026-12-07T12:28:00+03:30' },
    ],
  },
]

export const ticketSupportExample = `import {
  NewTicketForm,
  TicketConversation,
  TicketQueue,
} from '@/components/patterns/TicketSupport'

// Pass your support data and action handlers to the three panels.
<TicketQueue
  tickets={tickets}
  selectedId={ticket.id}
  onSelect={selectTicket}
  onNewTicket={focusNewTicketForm}
/>
<TicketConversation
  key={ticket.id}
  ticket={ticket}
  onReply={sendReply}
  onStatusChange={setTicketStatus}
/>
<NewTicketForm
  requesterRef={requesterRef}
  createdId={createdTicketId}
  onCreate={createTicket}
  onViewTicket={selectTicket}
/>`

export const ticketAccordionExample = `import { TicketAccordion } from '@/components/patterns/TicketSupport'

<TicketAccordion
  tickets={tickets}
  onReply={sendReply}
  onStatusChange={setTicketStatus}
/>`

export const ticketTableExample = `import { TicketTable } from '@/components/patterns/TicketSupport'

<TicketTable
  tickets={tickets}
  onReply={sendReply}
  onStatusChange={setTicketStatus}
/>`
