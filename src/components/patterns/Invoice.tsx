import { useState } from 'react'
import { Card } from '@/components/blocks/Card'
import { Drawer } from '@/components/blocks/Drawer'
import { Badge } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { ScrollView } from '@/components/primitives/ScrollView'

const invoiceStatuses = {
  paid: { label: 'Paid', color: 'success' },
  open: { label: 'Open', color: 'brand' },
  overdue: { label: 'Overdue', color: 'danger' },
} as const

type InvoiceStatus = keyof typeof invoiceStatuses

export type InvoiceData = {
  number: string
  description: string
  issuer: string
  customer: string
  issuedOn: string
  dueOn: string
  paidOn?: string
  status: InvoiceStatus
  currency: string
  lines: readonly { id: string; description: string; quantity: number; unitPriceCents: number }[]
  taxCents?: number
}

function getTotals({ lines, taxCents = 0 }: InvoiceData) {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPriceCents, 0)
  return { subtotal, tax: taxCents, total: subtotal + taxCents }
}

function moneyFormatter(currency: string) {
  const formatter = new Intl.NumberFormat('en-US', { style: 'currency', currency })
  return (cents: number) => formatter.format(cents / 100)
}

function InvoiceDate({ date }: { date: string }) {
  const displayDate = new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeZone: 'UTC',
  }).format(new Date(date))
  return <time dateTime={date}>{displayDate}</time>
}

function InvoiceStatusBadge({ status }: { status: InvoiceStatus }) {
  const { label, color } = invoiceStatuses[status]
  return <Badge variant="tint" color={color} size="xsmall">{label}</Badge>
}

export function InvoiceDetails({ invoice }: { invoice: InvoiceData }) {
  const { subtotal, tax, total } = getTotals(invoice)
  const money = moneyFormatter(invoice.currency)
  const paid = invoice.status === 'paid'
  const cell = 'px-3 py-2 text-end tabular-nums whitespace-nowrap'

  return (
    <Card className="@container divide-y divide-CardStrokeColorDefault">
      <header className="space-y-4 p-4 @min-[36rem]:p-6">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 wrap-anywhere">
            <p className="typography-caption text-TextFillColorSecondary">{invoice.issuer}</p>
            <h3 className="typography-subtitle">Invoice {invoice.number}</h3>
            <p className="typography-body text-TextFillColorSecondary">{invoice.description}</p>
          </div>
          <InvoiceStatusBadge status={invoice.status} />
        </div>
        <dl className="grid gap-3 border-t border-CardStrokeColorDefault pt-4 typography-body @min-[24rem]:grid-cols-3">
          <div>
            <dt className="typography-caption text-TextFillColorSecondary">Bill to</dt>
            <dd className="wrap-anywhere">{invoice.customer}</dd>
          </div>
          <div>
            <dt className="typography-caption text-TextFillColorSecondary">Issued</dt>
            <dd><InvoiceDate date={invoice.issuedOn} /></dd>
          </div>
          <div>
            <dt className="typography-caption text-TextFillColorSecondary">{paid && invoice.paidOn ? 'Paid on' : 'Due'}</dt>
            <dd><InvoiceDate date={paid && invoice.paidOn ? invoice.paidOn : invoice.dueOn} /></dd>
          </div>
        </dl>
      </header>
      <ScrollView orientation="horizontal" aria-label="Invoice line items">
        <table className="w-full min-w-80 text-start typography-body">
          <thead className="bg-SubtleFillColorSecondary typography-caption text-TextFillColorSecondary">
            <tr>
              <th scope="col" className="px-4 py-2 text-start font-semibold @min-[36rem]:ps-6">Description</th>
              <th scope="col" className={cell}>Qty</th>
              <th scope="col" className={cell}>Rate</th>
              <th scope="col" className={`${cell} pe-4 @min-[36rem]:pe-6`}>Amount</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-CardStrokeColorDefault">
            {invoice.lines.map((line) => (
              <tr key={line.id}>
                <th scope="row" className="px-4 py-2 text-start font-normal wrap-anywhere @min-[36rem]:ps-6">{line.description}</th>
                <td className={cell}>{line.quantity}</td>
                <td className={cell}>{money(line.unitPriceCents)}</td>
                <td className={`${cell} pe-4 @min-[36rem]:pe-6`}>{money(line.quantity * line.unitPriceCents)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </ScrollView>
      <div className="p-4 @min-[36rem]:p-6">
        <dl className="ms-auto max-w-64 space-y-2 typography-body tabular-nums">
          <div className="flex justify-between gap-4">
            <dt className="text-TextFillColorSecondary">Subtotal</dt>
            <dd>{money(subtotal)}</dd>
          </div>
          {invoice.taxCents !== undefined && (
            <div className="flex justify-between gap-4">
              <dt className="text-TextFillColorSecondary">Tax</dt>
              <dd>{money(tax)}</dd>
            </div>
          )}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-t border-CardStrokeColorDefault pt-2 typography-body-large-strong">
            <dt>{paid ? 'Total paid' : 'Amount due'}</dt>
            <dd className="wrap-anywhere">{money(total)}</dd>
          </div>
        </dl>
      </div>
    </Card>
  )
}

function InvoiceDrawer({ invoice }: { invoice: InvoiceData }) {
  return (
    <Drawer.Root>
      <Drawer.Trigger render={<Button size="small" />} aria-label={`View invoice ${invoice.number}`}>
        View invoice
      </Drawer.Trigger>
      <Drawer.Content side="right" size="large">
        <Drawer.Header title="Invoice details" closeLabel="Close invoice details" />
        <Drawer.Body aria-label="Invoice details">
          <InvoiceDetails invoice={invoice} />
        </Drawer.Body>
      </Drawer.Content>
    </Drawer.Root>
  )
}

export function InvoiceSummary({ invoice }: { invoice: InvoiceData }) {
  const total = moneyFormatter(invoice.currency)(getTotals(invoice).total)
  const paid = invoice.status === 'paid'

  return (
    <Card className="divide-y divide-CardStrokeColorDefault">
      <div className="space-y-3 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div className="min-w-0 wrap-anywhere">
            <h3 className="typography-body-strong">{invoice.number}</h3>
            <p className="typography-body text-TextFillColorSecondary">{invoice.description}</p>
          </div>
          <InvoiceStatusBadge status={invoice.status} />
        </div>
        <dl>
          <dt className="typography-caption text-TextFillColorSecondary">{paid ? 'Total paid' : 'Amount due'}</dt>
          <dd className="typography-title tabular-nums wrap-anywhere">{total}</dd>
        </dl>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 p-4">
        <p className="typography-caption text-TextFillColorSecondary">
          {paid ? 'Issued ' : 'Due '}<InvoiceDate date={paid ? invoice.issuedOn : invoice.dueOn} />
        </p>
        <InvoiceDrawer invoice={invoice} />
      </div>
    </Card>
  )
}

const historyFilters = [
  { value: 'all', label: 'All' },
  { value: 'paid', label: 'Paid' },
  { value: 'open', label: 'Open' },
  { value: 'overdue', label: 'Overdue' },
] as const

export function InvoiceHistory({ invoices }: { invoices: readonly InvoiceData[] }) {
  const [filter, setFilter] = useState<typeof historyFilters[number]['value']>('all')
  const visibleInvoices = filter === 'all' ? invoices : invoices.filter((invoice) => invoice.status === filter)

  return (
    <Card className="@container divide-y divide-CardStrokeColorDefault">
      <div role="group" aria-label="Filter invoices by status" className="flex flex-wrap gap-2 p-4">
        {historyFilters.map(({ value, label }) => (
          <Button
            key={value}
            size="small"
            variant={filter === value ? 'accent' : 'standard'}
            aria-pressed={filter === value}
            onClick={() => setFilter(value)}
          >
            {label}
          </Button>
        ))}
        <span role="status" className="sr-only">
          {visibleInvoices.length} {visibleInvoices.length === 1 ? 'invoice' : 'invoices'}
        </span>
      </div>
      {visibleInvoices.length ? (
        <ul aria-label="Invoices" className="divide-y divide-CardStrokeColorDefault">
          {visibleInvoices.map((invoice) => (
            <li
              key={invoice.number}
              className="grid gap-2 p-4 @min-[33rem]:grid-cols-[minmax(0,1fr)_5rem_6rem_auto] @min-[33rem]:items-center @min-[33rem]:gap-4"
            >
              <div className="min-w-0 wrap-anywhere">
                <p className="typography-body-strong">{invoice.number}</p>
                <p className="typography-caption text-TextFillColorSecondary">
                  {invoice.description} · <InvoiceDate date={invoice.issuedOn} />
                </p>
              </div>
              <div><InvoiceStatusBadge status={invoice.status} /></div>
              <p className="typography-body-strong tabular-nums wrap-anywhere @min-[33rem]:text-end">
                {moneyFormatter(invoice.currency)(getTotals(invoice).total)}
              </p>
              <div><InvoiceDrawer invoice={invoice} /></div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="p-4 typography-body text-TextFillColorSecondary">No invoices match this status.</p>
      )}
    </Card>
  )
}
