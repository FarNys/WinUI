import { InvoiceDetails, InvoiceHistory, InvoiceSummary } from '@/components/patterns/Invoice'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  invoiceDetailsExample, invoiceHistory, invoiceHistoryExample, invoiceSources,
  invoiceSummaryExample, openInvoice, paidInvoice,
} from './invoicePageData'

export function InvoicePage() {
  return (
    <div className="@container space-y-8">
      <GalleryHeader
        title="Invoice"
        description="Show line items and totals, highlight a balance due, or let customers browse past invoices."
        sources={invoiceSources}
      />
      <div className="grid items-start gap-6 @min-[53rem]:grid-cols-[1.65fr_1fr]">
        <section aria-labelledby="invoice-details-title" className="min-w-0 space-y-3">
          <h2 id="invoice-details-title" className="typography-subtitle">Itemized invoice</h2>
          <InvoiceDetails invoice={paidInvoice} />
          <GalleryExample>{invoiceDetailsExample}</GalleryExample>
        </section>
        <section aria-labelledby="invoice-summary-title" className="min-w-0 space-y-3">
          <h2 id="invoice-summary-title" className="typography-subtitle">Balance due</h2>
          <InvoiceSummary invoice={openInvoice} />
          <GalleryExample>{invoiceSummaryExample}</GalleryExample>
        </section>
      </div>
      <section aria-labelledby="invoice-history-title" className="space-y-3">
        <h2 id="invoice-history-title" className="typography-subtitle">Invoice history</h2>
        <InvoiceHistory invoices={invoiceHistory} />
        <GalleryExample>{invoiceHistoryExample}</GalleryExample>
      </section>
    </div>
  )
}
