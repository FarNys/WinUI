import type { InvoiceData } from '@/components/patterns/Invoice'

const billing = { issuer: 'Northstar Studio', customer: 'Juniper Works', currency: 'USD' }

export const paidInvoice = {
  ...billing,
  number: 'INV-1048',
  description: 'Design system handoff',
  issuedOn: '2026-11-18',
  dueOn: '2026-12-02',
  paidOn: '2026-11-26',
  status: 'paid',
  lines: [
    { id: 'audit', description: 'Component audit', quantity: 1, unitPriceCents: 52000 },
    { id: 'docs', description: 'Documentation sessions', quantity: 2, unitPriceCents: 18000 },
    { id: 'handoff', description: 'Handoff workshop', quantity: 1, unitPriceCents: 32000 },
  ],
  taxCents: 9600,
} satisfies InvoiceData

export const openInvoice = {
  ...billing,
  number: 'INV-1052',
  description: 'December workspace plan',
  issuedOn: '2026-12-01',
  dueOn: '2026-12-15',
  status: 'open',
  lines: [{ id: 'seats', description: 'Workspace seats', quantity: 12, unitPriceCents: 2400 }],
} satisfies InvoiceData

export const invoiceHistory = [
  openInvoice,
  paidInvoice,
  {
    ...billing,
    number: 'INV-1044',
    description: 'Custom icon set',
    issuedOn: '2026-11-12',
    dueOn: '2026-11-26',
    status: 'overdue',
    lines: [{ id: 'icons', description: 'Custom Fluent icons', quantity: 6, unitPriceCents: 8500 }],
  },
] satisfies readonly InvoiceData[]

export const invoiceSources = [
  { label: 'WinUI list and details guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/list-details' },
] as const

export const invoiceDetailsExample = `import { InvoiceDetails, type InvoiceData } from '@/components/patterns/Invoice'

const invoice: InvoiceData = {
  number: 'INV-1048',
  description: 'Design system handoff',
  issuer: 'Northstar Studio',
  customer: 'Juniper Works',
  issuedOn: '2026-11-18',
  dueOn: '2026-12-02',
  paidOn: '2026-11-26',
  status: 'paid',
  currency: 'USD',
  lines: [
    { id: 'audit', description: 'Component audit', quantity: 1, unitPriceCents: 52000 },
  ],
  taxCents: 4160,
}

<InvoiceDetails invoice={invoice} />`

export const invoiceSummaryExample = `import { InvoiceSummary } from '@/components/patterns/Invoice'

<InvoiceSummary invoice={openInvoice} />`

export const invoiceHistoryExample = `import { InvoiceHistory } from '@/components/patterns/Invoice'

<InvoiceHistory invoices={[openInvoice, paidInvoice, overdueInvoice]} />`
