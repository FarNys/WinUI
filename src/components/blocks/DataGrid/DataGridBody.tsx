import { Checkbox } from '@/components/primitives/Checkbox'
import { DataGridCell } from './DataGridCell'
import { useDataGrid } from './dataGridContext'

function DataGridRow({ index }: { index: number }) {
  const { columns, rows, compact, selectable, toggleRow, renderCell } = useDataGrid()
  const { id, label, selected } = rows[index]

  return (
    <tr
      data-selected={selected || undefined}
      className="hover:bg-SubtleFillColorSecondary data-selected:bg-AccentFillColorDefault/8 data-selected:hover:bg-AccentFillColorDefault/12 [&:not(:last-child)>td]:border-b"
    >
      {selectable && (
        <DataGridCell
          align="center"
          className={selected ? 'relative before:absolute before:inset-s-0 before:top-1/2 before:h-4 before:w-[3px] before:-translate-y-1/2 before:rounded-full before:bg-AccentFillColorDefault forced-colors:before:bg-SystemColorHighlightColor forced-colors:before:forced-color-adjust-none' : undefined}
        >
          <Checkbox
            aria-label={`Select ${label}`}
            checked={selected}
            onCheckedChange={() => toggleRow(id)}
            size={compact ? 'xsmall' : 'small'}
            className="align-middle"
          />
        </DataGridCell>
      )}
      {columns.map(({ columnId, align }, columnIndex) => (
        <DataGridCell key={columnId} align={align}>{renderCell(index, columnIndex)}</DataGridCell>
      ))}
    </tr>
  )
}

export function DataGridBody() {
  const { rows, isRefetching } = useDataGrid()

  return (
    <tbody
      inert={isRefetching}
      className={isRefetching ? 'relative after:absolute after:inset-0 after:z-[1] after:bg-SolidBackgroundFillColorBase/45' : undefined}
    >
      {rows.map(({ id }, index) => (
        <DataGridRow key={`${typeof id}:${id}`} index={index} />
      ))}
    </tbody>
  )
}
