import { useState } from 'react'
import { DataGrid, type DataGridColumn, type DataGridRowId } from '@/components/blocks/DataGrid'
import { Badge, type BadgeProps } from '@/components/primitives/Badge'
import { Button } from '@/components/primitives/Button'
import { ButtonGalleryLayout } from '@/pages/button/ButtonGalleryLayout'
import { dataGridExample, dataGridSource, dataGridStates, workItems, type WorkItem } from './dataGridPageData'

const statusColors: Record<WorkItem['status'], BadgeProps['color']> = {
  'In progress': 'brand',
  'In review': 'warning',
  Done: 'success',
}

const columns: readonly DataGridColumn<WorkItem>[] = [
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
    renderCell: ({ status }) => (
      <Badge className="whitespace-nowrap" size="xsmall" shape="rounded" variant="tint" color={statusColors[status]}>
        {status}
      </Badge>
    ),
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
          tableData={state === 'empty' ? [] : workItems}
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
            {selectedIds.length} of {workItems.length} selected
          </output>
        </div>
        <DataGrid
          aria-label="Selectable work items"
          tableData={workItems}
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
