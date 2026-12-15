import { cn } from 'cn'
import { useId, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { DataGrid, type DataGridColumn, type DataGridProps, type DataGridRowId } from '@/components/blocks/DataGrid'
import { DropDownButton } from '@/components/blocks/DropDownButton'
import { Pagination } from '@/components/blocks/Pagination'
import { Select } from '@/components/blocks/Select'
import { ArrowUpIcon } from '@/components/icons/ArrowUpIcon'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { SortIcon } from '@/components/icons/SortIcon'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { TextBox } from '@/components/primitives/TextBox'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import {
  channelFilterExample, columnActionsExample, dataGridPatternsSources, densityExample,
  deviceFilterExample, deviceLocationOptions, devices, deviceStatusOptions, invoiceAmountFilterExample,
  invoiceAmountRanges, invoices, releaseChannels, releases, sortExample,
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
  { columnId: 'name', header: 'Release' },
  { columnId: 'channel', header: 'Channel' },
  { columnId: 'shipDate', header: 'Ship date', renderCell: ({ shipDate }: Release) => dateFormat.format(new Date(shipDate)) },
  { columnId: 'builds', header: 'Builds', align: 'end', width: '7rem' },
] as const

function SortableReleases() {
  const [sort, setSort] = useState<Sort<typeof releaseColumns[number]['columnId']>>({ key: 'shipDate', direction: 'descending' })
  const columns = releaseColumns.map((column): DataGridColumn<Release> => {
    const { columnId, header } = column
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
          {header}
        </Button>
      ),
    }
  })

  return <DataGrid aria-label="Release schedule" tableData={sortRows(releases, sort)} tableHeader={columns} />
}

const invoiceIdColumn: DataGridColumn<Invoice> = {
  columnId: 'id', header: 'Invoice',
  renderCell: ({ id }) => <span className="whitespace-nowrap font-semibold">{id}</span>,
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
    invoiceIdColumn,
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

function FilteredGrid<Row extends object>({
  title, total, unit, controls, tableData, tableHeader, emptyComponent,
}: Pick<DataGridProps<Row>, 'tableData' | 'tableHeader' | 'emptyComponent'> & {
  title: string
  total: number
  unit: string
  controls?: ReactNode
}) {
  const titleId = useId()

  return (
    <div className="min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault">
      <div className="space-y-3 border-b border-DividerStrokeColorDefault px-4 py-3">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 id={titleId} className="typography-body-strong">{title}</h3>
          <p role="status" className="typography-caption tabular-nums text-TextFillColorSecondary">
            {tableData.length} of {total} {unit}
          </p>
        </div>
        {controls}
      </div>
      <DataGrid
        aria-labelledby={titleId}
        className="rounded-t-none rounded-b-lg border-0 bg-transparent"
        tableData={tableData}
        tableHeader={tableHeader}
        emptyComponent={emptyComponent}
      />
    </div>
  )
}

function ReleaseChannelFilter() {
  const [channel, setChannel] = useState<Release['channel'] | 'All'>('All')
  const rows = releases.filter((release) => channel === 'All' || release.channel === channel)

  return (
    <FilteredGrid
      title="Releases by channel"
      unit="releases"
      total={releases.length}
      tableData={rows}
      tableHeader={releaseColumns}
      emptyComponent="No releases in this channel."
      controls={(
        <div role="group" aria-label="Release channel" className="flex flex-wrap gap-2">
          {releaseChannels.map((option) => (
            <Button
              key={option}
              size="small"
              variant={channel === option ? 'accent' : 'standard'}
              aria-pressed={channel === option}
              className="rounded-full motion-safe:transition-colors motion-safe:duration-[83ms]"
              onClick={() => setChannel(option)}
            >
              {option}
            </Button>
          ))}
        </div>
      )}
    />
  )
}

function DeviceFilterSelect({
  label, items, value, onValueChange,
}: {
  label: string
  items: readonly { value: string; label: string }[]
  value: string
  onValueChange: (value: string) => void
}) {
  return (
    <div className="min-w-0 grow sm:grow-0">
      <Select.Root items={items} value={value} onValueChange={(next) => onValueChange(next ?? '')}>
        <Select.Trigger aria-label={label} />
        <Select.Content>
          {items.map((item) => <Select.Item key={item.value} value={item.value}>{item.label}</Select.Item>)}
        </Select.Content>
      </Select.Root>
    </div>
  )
}

function DeviceToolbarFilters() {
  const searchRef = useRef<HTMLInputElement>(null)
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState('')
  const [location, setLocation] = useState('')
  const term = query.trim().toLowerCase()
  const rows = devices.filter((device) =>
    (!status || device.status === status) &&
    (!location || device.location === location) &&
    [device.name, device.id].some((value) => value.toLowerCase().includes(term)),
  )

  function clearFilters() {
    setQuery('')
    setStatus('')
    setLocation('')
    searchRef.current?.focus()
  }

  return (
    <FilteredGrid
      title="Filtered device inventory"
      unit="devices"
      total={devices.length}
      tableData={rows}
      tableHeader={deviceColumns}
      emptyComponent="No devices match. Change or clear the filters."
      controls={(
        <div className="flex flex-wrap items-center gap-2">
          <TextBox
            ref={searchRef}
            aria-label="Filter devices by name or asset ID"
            clearLabel="Clear device filter search"
            type="search"
            placeholder="Search name or asset ID"
            className="w-full sm:w-56"
            value={query}
            onChange={(event) => setQuery(event.currentTarget.value)}
          />
          <DeviceFilterSelect label="Device status" items={deviceStatusOptions} value={status} onValueChange={setStatus} />
          <DeviceFilterSelect label="Device location" items={deviceLocationOptions} value={location} onValueChange={setLocation} />
          <Button variant="subtle" disabled={!query && !status && !location} onClick={clearFilters}>
            Clear filters
          </Button>
        </div>
      )}
    />
  )
}

function InvoiceAmountFilter() {
  const [range, setRange] = useState(invoiceAmountRanges[0])
  const rows = invoices.filter(({ amount }) => amount >= range.min && amount < range.max)
  const columns: DataGridColumn<Invoice>[] = [
    invoiceIdColumn,
    ...invoiceColumns.map((column): DataGridColumn<Invoice> => ({
      ...column,
      header: column.columnId === 'amount' ? (
        <DropDownButton.Root>
          <DropDownButton.Trigger
            size="small"
            variant="subtle"
            aria-label={`Filter by amount: ${range.label}`}
            className="-me-2 whitespace-nowrap font-semibold"
          >
            {range === invoiceAmountRanges[0] ? 'Amount' : `Amount · ${range.label}`}
          </DropDownButton.Trigger>
          <DropDownButton.Content align="end">
            {invoiceAmountRanges.map((option) => (
              <DropDownButton.Item key={option.label} aria-current={range === option || undefined} onClick={() => setRange(option)}>
                <span aria-hidden="true" className="grid size-4 shrink-0 place-items-center">
                  {range === option && <CheckIcon className="size-3" />}
                </span>
                {option.label}
              </DropDownButton.Item>
            ))}
          </DropDownButton.Content>
        </DropDownButton.Root>
      ) : column.label,
    })),
  ]

  return (
    <FilteredGrid
      title="Filtered invoices"
      unit="invoices"
      total={invoices.length}
      tableData={rows}
      tableHeader={columns}
      emptyComponent="No invoices in this amount range."
    />
  )
}

export function DataGridPatternsPage() {
  return (
    <div className="min-w-0 space-y-8">
      <GalleryHeader
        title="DataGrid"
        description="Make tabular data easier to scan and manage with sorting, column actions, adjustable row density, and filters."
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
      <section aria-labelledby="release-channel-filter" className="min-w-0 space-y-3">
        <div>
          <h2 id="release-channel-filter" className="typography-subtitle">Quick channel filter</h2>
          <p className="typography-body text-TextFillColorSecondary">Choose a release channel to narrow the schedule, or choose All to show every release.</p>
        </div>
        <ReleaseChannelFilter />
        <GalleryExample>{channelFilterExample}</GalleryExample>
      </section>
      <section aria-labelledby="device-toolbar-filters" className="min-w-0 space-y-3">
        <div>
          <h2 id="device-toolbar-filters" className="typography-subtitle">Combined toolbar filters</h2>
          <p className="typography-body text-TextFillColorSecondary">Search by device name or asset ID and narrow the results by status and location.</p>
        </div>
        <DeviceToolbarFilters />
        <GalleryExample>{deviceFilterExample}</GalleryExample>
      </section>
      <section aria-labelledby="invoice-amount-filter" className="min-w-0 space-y-3">
        <div>
          <h2 id="invoice-amount-filter" className="typography-subtitle">Column header filter</h2>
          <p className="typography-body text-TextFillColorSecondary">Open the Amount header menu to show invoices within a specific range.</p>
        </div>
        <InvoiceAmountFilter />
        <GalleryExample>{invoiceAmountFilterExample}</GalleryExample>
      </section>
    </div>
  )
}
