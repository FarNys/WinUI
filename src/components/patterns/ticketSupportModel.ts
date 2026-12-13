export const ticketStatuses = ['Open', 'Waiting', 'Resolved'] as const
export const ticketCategories = ['Account access', 'Billing', 'Technical issue', 'Other'] as const

export type TicketStatus = (typeof ticketStatuses)[number]
export type TicketCategory = (typeof ticketCategories)[number]

export type TicketMessage = {
  author: string
  fromSupport?: boolean
  body: string
  sentAt: string
}

export type SupportTicket = {
  id: string
  subject: string
  requester: string
  category: TicketCategory
  status: TicketStatus
  messages: readonly TicketMessage[]
}

export type NewSupportTicket = Pick<SupportTicket, 'subject' | 'requester' | 'category'> & {
  description: string
}
