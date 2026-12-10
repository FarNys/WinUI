import { Checkbox } from '@/components/primitives/Checkbox'
import { DataGridCell } from './DataGridCell'
import { useDataGrid } from './dataGridContext'

export function DataGridHeader() {
  const { columns, rows, compact, selectable, allSelected, toggleAll, isRefetching } = useDataGrid()

  return (
    <thead className="sticky top-0 z-10 bg-SolidBackgroundFillColorSecondary typography-body-strong text-TextFillColorSecondary">
      <tr className="[&>th]:border-b">
        {selectable && (
          <DataGridCell header align="center" className="w-px">
            <Checkbox
              aria-label="Select all rows"
              checked={allSelected}
              disabled={rows.length === 0 || isRefetching}
              onCheckedChange={toggleAll}
              size={compact ? 'xsmall' : 'small'}
              className="align-middle"
            />
          </DataGridCell>
        )}
        {columns.map(({ columnId, header, align, width, sortDirection }) => (
          <DataGridCell key={columnId} header align={align} width={width} sortDirection={sortDirection}>
            {header ?? columnId}
          </DataGridCell>
        ))}
      </tr>
    </thead>
  )
}
