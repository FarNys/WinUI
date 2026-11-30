import { isValidElement, useState, type ReactNode } from 'react'
import { DataGridContext } from './dataGridContext'
import type { DataGridProviderProps, DataGridRowId } from './dataGridTypes'
import { TableCellContext } from './tableCellContext'

function defaultRowId(row: object, index: number): DataGridRowId {
  if ('id' in row && (typeof row.id === 'string' || typeof row.id === 'number')) return row.id
  return index
}

function defaultCellContent(value: unknown): ReactNode {
  if (value == null) return null
  if (isValidElement(value)) return value
  return String(value)
}

export function DataGridProvider<Row extends object>({
  children,
  tableData,
  tableHeader,
  compact = false,
  mode = 'simple',
  isLoading = false,
  isRefetching = false,
  isError = false,
  emptyComponent = 'No rows to display.',
  getRowId,
  getRowLabel,
  selectedRowIds,
  defaultSelectedRowIds = [],
  onSelectedRowIdsChange,
}: DataGridProviderProps<Row> & { children: ReactNode }) {
  const [uncontrolledIds, setUncontrolledIds] = useState(defaultSelectedRowIds)
  const selectedIds = new Set(selectedRowIds ?? uncontrolledIds)
  const selectable = mode === 'selection'
  const state = isLoading ? 'loading' : isError ? 'error' : tableData.length === 0 ? 'empty' : 'ready'
  const rows = state === 'ready' ? tableData.map((row, index) => {
    const id = getRowId?.(row) ?? defaultRowId(row, index)
    return { id, label: getRowLabel?.(row) ?? `row ${index + 1}`, selected: selectable && selectedIds.has(id) }
  }) : []
  const selectedCount = rows.filter(({ selected }) => selected).length
  const allSelected = selectedCount === 0 ? false : selectedCount === rows.length ? true : 'indeterminate'

  function updateSelection(next: Set<DataGridRowId>) {
    const ids = [...next]
    if (selectedRowIds === undefined) setUncontrolledIds(ids)
    onSelectedRowIdsChange?.(ids)
  }

  function toggleAll() {
    if (!selectable || rows.length === 0) return
    const next = new Set(selectedIds)
    for (const { id } of rows) {
      if (allSelected === true) next.delete(id)
      else next.add(id)
    }
    updateSelection(next)
  }

  function toggleRow(id: DataGridRowId) {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    updateSelection(next)
  }

  function renderCell(rowIndex: number, columnIndex: number) {
    const row = tableData[rowIndex]
    const { columnId, renderCell: render } = tableHeader[columnIndex]
    const value = row[columnId as keyof Row]
    const content = render ? render(row) : defaultCellContent(value)

    return (
      <TableCellContext.Provider value={{ value, row, columnId }}>
        {content}
      </TableCellContext.Provider>
    )
  }

  return (
    <DataGridContext.Provider value={{
      columns: tableHeader,
      rows,
      compact,
      state,
      isRefetching: isRefetching && !isLoading && !isError,
      emptyComponent,
      selectable,
      allSelected,
      toggleAll,
      toggleRow,
      renderCell,
    }}>
      {children}
    </DataGridContext.Provider>
  )
}
