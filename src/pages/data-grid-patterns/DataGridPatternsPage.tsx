import { cn } from 'cn'
import { useLayoutEffect, useRef, useState } from 'react'
import { DataGrid, type DataGridColumn, type DataGridRowId } from '@/components/blocks/DataGrid'
import { DropDownButton } from '@/components/blocks/DropDownButton'
import { Pagination } from '@/components/blocks/Pagination'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { SortIcon } from '@/components/icons/SortIcon'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  columnActionsExample, dataGridPatternsSources, densityExample, devices, invoices, releases, sortExample,
  type Device, type Invoice, type Release,
} from './dataGridPatternsPageData'

type SortDirection = 'ascending' | 'descending'
type Sort<Key> = { key: Key; direction: SortDirection }

const collator = new Intl.Collator('en', { numeric: true })
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })
const currencyFormat = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' })

function sortRows<Key extends string, Row extends Record<Key, string | number>>(
  rows: readonly Row[], sort: Sort<Key>,
) {
  const { key, direction } = sort
  return rows.toSorted((a, b) => {
    const first = a[key]
    const second = b[key]
    const order = typeof first === 'number' && typeof second === 'number'
      ? first - second
      : collator.compare(String(first), String(second))
    return direction === 'ascending' ? order : -order
  })
}

function SortArrow({ direction }: { direction: SortDirection }) {
  return (
    <ArrowUpIcon className={cn(
      'size-3 motion-safe:transition-transform motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]',
      direction === 'descending' && 'rotate-180',
    )} />
  )
}

const releaseColumns = [
  { columnId: 'name', label: 'Release' },
  { columnId: 'channel', label: 'Channel' },
  { columnId: 'shipDate', label: 'Ship date', renderCell: ({ shipDate }: Release) => dateFormat.format(new Date(shipDate)) },
  { columnId: 'builds', label: 'Builds', align: 'end', width: '7rem' },
] as const

function SortableReleases() {
  const [sort, setSort] = useState<Sort<typeof releaseColumns[number]['columnId']>>({ key: 'shipDate', direction: 'descending' })
  const columns = releaseColumns.map((column): DataGridColumn<Release> => {
    const { columnId, label } = column
    const direction = sort.key === columnId ? sort.direction : undefined

    return {
      ...column,
      sortDirection: direction,
      header: (
        <Button
          size="small"
          variant="subtle"
          className="-mx-2 whitespace-nowrap font-semibold"
          endIcon={direction ? <SortArrow direction={direction} /> : <SortIcon className="text-TextFillColorSecondary" />}
          onClick={() => setSort({ key: columnId, direction: direction === 'ascending' ? 'descending' : 'ascending' })}
        >
          {label}
        </Button>
      ),
    }
  })

  return <DataGrid aria-label="Release schedule" tableData={sortRows(releases, sort)} tableHeader={columns} />
}

const invoiceColumns = [
  { columnId: 'client', label: 'Client' },
  { columnId: 'issued', label: 'Issued', renderCell: ({ issued }: Invoice) => dateFormat.format(new Date(issued)) },
  {
    columnId: 'amount', label: 'Amount', align: 'end', width: '8rem',
    renderCell: ({ amount }: Invoice) => <span className="whitespace-nowrap tabular-nums">{currencyFormat.format(amount)}</span>,
  },
] as const

type InvoiceColumn = typeof invoiceColumns[number]['columnId']

function InvoiceColumnActions() {
  const [hidden, setHidden] = useState<InvoiceColumn[]>([])
  const [sort, setSort] = useState<Sort<InvoiceColumn> | null>(null)
  const columnsTrigger = useRef<HTMLButtonElement>(null)
  const restoreFocus = useRef(false)

  useLayoutEffect(() => {
    if (!restoreFocus.current) return
    restoreFocus.current = false
    columnsTrigger.current?.focus()
  }, [hidden])

  function toggleColumn(key: InvoiceColumn) {
    setHidden((current) => current.includes(key) ? current.filter((value) => value !== key) : [...current, key])
    setSort((current) => current?.key === key ? null : current)
  }

  const columns: DataGridColumn<Invoice>[] = [
    { columnId: 'id', header: 'Invoice', renderCell: ({ id }) => <span className="whitespace-nowrap font-semibold">{id}</span> },
    ...invoiceColumns.filter(({ columnId }) => !hidden.includes(columnId)).map((column): DataGridColumn<Invoice> => {
      const { columnId, label } = column
      const direction = sort?.key === columnId ? sort.direction : undefined
      return {
        ...column,
        sortDirection: direction,
        header: (
          <DropDownButton.Root>
            <DropDownButton.Trigger size="small" variant="subtle" className="-mx-2 whitespace-nowrap font-semibold" aria-label={`${label} column actions`}>
              {label}
              {direction && <SortArrow direction={direction} />}
            </DropDownButton.Trigger>
            <DropDownButton.Content align={columnId === 'amount' ? 'end' : 'start'}>
              <DropDownButton.Item onClick={() => setSort({ key: columnId, direction: 'ascending' })}>Sort ascending</DropDownButton.Item>
              <DropDownButton.Item onClick={() => setSort({ key: columnId, direction: 'descending' })}>Sort descending</DropDownButton.Item>
              {direction && <DropDownButton.Item onClick={() => setSort(null)}>Clear sort</DropDownButton.Item>}
              <DropDownButton.Separator />
              <DropDownButton.Item onClick={() => {
                restoreFocus.current = true
                toggleColumn(columnId)
              }}>
                Hide column
              </DropDownButton.Item>
            </DropDownButton.Content>
          </DropDownButton.Root>
        ),
      }
    }),
  ]

  return (
    <div className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <div className="flex items-center justify-between gap-2 border-b border-DividerStrokeColorDefault px-4 py-2">
        <h3 className="typography-body-strong">Invoices</h3>
        <DropDownButton.Root>
          <DropDownButton.Trigger size="small" ref={columnsTrigger}>Columns</DropDownButton.Trigger>
          <DropDownButton.Content align="end">
            {invoiceColumns.map(({ columnId, label }) => (
              <DropDownButton.Item key={columnId} onClick={() => toggleColumn(columnId)}>
                {hidden.includes(columnId) ? `Show ${label}` : `Hide ${label}`}
              </DropDownButton.Item>
            ))}
          </DropDownButton.Content>
        </DropDownButton.Root>
      </div>
      <DataGrid
        aria-label="Invoices"
        className="rounded-t-none rounded-b-lg border-0 bg-transparent"
        tableData={sort ? sortRows(invoices, sort) : invoices}
        tableHeader={columns}
      />
    </div>
  )
}

const deviceStatusColors: Record<Device['status'], BadgeProps['color']> = {
  Online: 'success', Offline: 'subtle', Maintenance: 'warning',
}

const deviceColumns: readonly DataGridColumn<Device>[] = [
  { columnId: 'name', header: 'Device', renderCell: ({ name }) => <span className="whitespace-nowrap font-semibold">{name}</span> },
  { columnId: 'id', header: 'Asset ID', renderCell: ({ id }) => <span className="whitespace-nowrap tabular-nums text-TextFillColorSecondary">{id}</span> },
  { columnId: 'location', header: 'Location', renderCell: ({ location }) => <span className="whitespace-nowrap">{location}</span> },
  {
    columnId: 'status', header: 'Status',
    renderCell: ({ status }) => <Badge size="xsmall" variant="tint" color={deviceStatusColors[status]}>{status}</Badge>,
  },
]

const devicesPerPage = 4

function DeviceInventory() {
  const [compact, setCompact] = useState(false)
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [selectedIds, setSelectedIds] = useState<DataGridRowId[]>([])
  const term = query.trim().toLowerCase()
  const matching = devices.filter((device) => [device.name, device.id, device.location].some((value) => value.toLowerCase().includes(term)))
  const start = (page - 1) * devicesPerPage
  const pageRows = matching.slice(start, start + devicesPerPage)

  return (
    <div className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-DividerStrokeColorDefault px-4 py-2">
        <TextBox
          aria-label="Search devices"
          type="search"
          placeholder="Search devices"
          clearLabel="Clear device search"
          className="w-56 max-w-full"
          value={query}
          onChange={(event) => {
            setQuery(event.currentTarget.value)
            setPage(1)
          }}
        />
        <ToggleSwitch size="small" checked={compact} onCheckedChange={setCompact} onLabel={null} offLabel={null}>
          Compact rows
        </ToggleSwitch>
      </div>
      <DataGrid
        aria-label="Device inventory"
        className="rounded-none border-0 bg-transparent"
        compact={compact}
        mode="selection"
        tableData={pageRows}
        tableHeader={deviceColumns}
        emptyComponent="No devices match your search."
        getRowLabel={(row) => row.name}
        selectedRowIds={selectedIds}
        onSelectedRowIdsChange={setSelectedIds}
      />
      <div className="flex min-h-12 flex-wrap items-center justify-between gap-2 border-t border-DividerStrokeColorDefault px-4 py-2">
        <p role="status" className="typography-caption tabular-nums text-TextFillColorSecondary">
          {matching.length > 0 ? `${start + 1}–${start + pageRows.length} of ${matching.length} devices` : '0 devices'}
          {selectedIds.length > 0 && ` · ${selectedIds.length} selected`}
        </p>
        <Pagination.Root
          aria-label="Device pages"
          page={page}
          pageCount={Math.ceil(matching.length / devicesPerPage)}
          size="small"
          onPageChange={setPage}
        />
      </div>
    </div>
  )
}

export function DataGridPatternsPage() {
  return (
    <div className="min-w-0 space-y-8">
      <GalleryHeader
        title="DataGrid"
        description="Make tabular data easier to scan and manage with sortable headers, column actions, and adjustable row density."
        sources={dataGridPatternsSources}
      />
      <section aria-labelledby="sortable-releases" className="min-w-0 space-y-3">
        <div>
          <h2 id="sortable-releases" className="typography-subtitle">Sortable headers</h2>
          <p className="typography-body text-TextFillColorSecondary">Select a release column to sort its values. Select it again to reverse the order.</p>
        </div>
        <SortableReleases />
        <GalleryExample>{sortExample}</GalleryExample>
      </section>
      <section aria-labelledby="invoice-column-actions" className="min-w-0 space-y-3">
        <div>
          <h2 id="invoice-column-actions" className="typography-subtitle">Column actions</h2>
          <p className="typography-body text-TextFillColorSecondary">Use a header menu to sort or hide that column. Use Columns to bring it back.</p>
        </div>
        <InvoiceColumnActions />
        <GalleryExample>{columnActionsExample}</GalleryExample>
      </section>
      <section aria-labelledby="compact-device-inventory" className="min-w-0 space-y-3">
        <div>
          <h2 id="compact-device-inventory" className="typography-subtitle">Compact rows and selection</h2>
          <p className="typography-body text-TextFillColorSecondary">Switch row density while you search, page through, and select devices.</p>
        </div>
        <DeviceInventory />
        <GalleryExample>{densityExample}</GalleryExample>
      </section>
    </div>
  )
}
