import { useState } from 'react'
import { DataGrid, useTableCell, type DataGridColumn, type DataGridRowId } from '@/components/blocks/DataGrid'
import { Dialog } from '@/components/blocks/Dialog'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout } from '@/pages/button/ButtonGalleryLayout'
import { dataGridExample, dataGridSource, dataGridStates, workItems, type WorkItem } from './dataGridPageData'

const statusColors: Record<WorkItem['status'], BadgeProps['color']> = {
  'In progress': 'brand',
  'In review': 'warning',
  Done: 'success',
}

function WorkItemStatus() {
  const { value: status } = useTableCell<WorkItem['status']>()

  return (
    <Badge className="whitespace-nowrap" size="xsmall" shape="rounded" variant="tint" color={statusColors[status]}>
      {status}
    </Badge>
  )
}

function WorkItemActions({ onMarkDone }: { onMarkDone: (id: WorkItem['id']) => void }) {
  const { row } = useTableCell<undefined, WorkItem>()

  return (
    <div className="flex items-center justify-end gap-2 whitespace-nowrap">
      <Button
        aria-label={`Mark ${row.title} as done`}
        title="Mark as done"
        size="xsmall"
        variant="subtle"
        icon={<CheckIcon />}
        disabled={row.status === 'Done'}
        onClick={() => onMarkDone(row.id)}
      />
      <Dialog.Root>
        <Dialog.Trigger render={<Button size="xsmall" aria-label={`Details for ${row.title}`} />}>
          Details
        </Dialog.Trigger>
        <Dialog.Content>
          <Dialog.Body title={row.title} description={`${row.id} · ${row.owner}`}>
            <p>{row.status} · {row.points} points</p>
          </Dialog.Body>
        </Dialog.Content>
      </Dialog.Root>
    </div>
  )
}

const workItemColumns: readonly DataGridColumn<WorkItem>[] = [
  {
    columnId: 'workItem',
    header: 'Work item',
    renderCell: ({ title, id }) => (
      <div className="whitespace-nowrap">
        <p className="font-semibold">{title}</p>
        <p className="typography-caption text-TextFillColorSecondary">{id}</p>
      </div>
    ),
  },
  { columnId: 'owner', header: 'Owner' },
  {
    columnId: 'status',
    header: 'Status',
    renderCell: () => <WorkItemStatus />,
  },
  {
    columnId: 'points',
    header: 'Points',
    align: 'end',
    width: '5rem',
  },
]

type PreviewState = (typeof dataGridStates)[number]['value']

export function DataGridPage() {
  const [state, setState] = useState<PreviewState>('ready')
  const [selectedIds, setSelectedIds] = useState<DataGridRowId[]>([])
  const [items, setItems] = useState(workItems)

  function markDone(id: WorkItem['id']) {
    setItems((current) => current.map((item) => item.id === id ? { ...item, status: 'Done' } : item))
  }

  const columns = [
    ...workItemColumns,
    {
      columnId: 'actions',
      header: 'Actions',
      align: 'end',
      renderCell: () => <WorkItemActions onMarkDone={markDone} />,
    },
  ] satisfies readonly DataGridColumn<WorkItem>[]

  return (
    <ButtonGalleryLayout
      title="DataGrid"
      description="Display data in columns with optional custom cells and row selection."
      source={dataGridSource}
      sourceLabel="Accessible table structure"
      example={dataGridExample}
    >
      <section aria-labelledby="data-grid-simple" className="space-y-4">
        <h2 id="data-grid-simple" className="typography-subtitle">Simple</h2>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Table state">
          {dataGridStates.map(({ value, label }) => (
            <Button
              key={value}
              size="small"
              aria-pressed={state === value}
              variant={state === value ? 'accent' : 'standard'}
              onClick={() => setState(value)}
            >
              {label}
            </Button>
          ))}
        </div>
        <DataGrid
          aria-label="Work items"
          tableData={state === 'empty' ? [] : items}
          tableHeader={columns}
          isLoading={state === 'loading'}
          isRefetching={state === 'refetching'}
          isError={state === 'error'}
          emptyComponent={(
            <>
              <p className="typography-body-strong text-TextFillColorPrimary">No work items</p>
              <p>New work items will appear here.</p>
            </>
          )}
        />
      </section>
      <section aria-labelledby="data-grid-selection" className="space-y-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h2 id="data-grid-selection" className="typography-subtitle">Compact selection</h2>
          <output className="typography-caption text-TextFillColorSecondary">
            {selectedIds.length} of {items.length} selected
          </output>
        </div>
        <DataGrid
          aria-label="Selectable work items"
          tableData={items}
          tableHeader={columns}
          mode="selection"
          compact
          getRowLabel={(row) => row.title}
          selectedRowIds={selectedIds}
          onSelectedRowIdsChange={setSelectedIds}
        />
      </section>
    </ButtonGalleryLayout>
  )
}
