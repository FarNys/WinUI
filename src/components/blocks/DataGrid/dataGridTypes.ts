import type { AriaAttributes, ComponentPropsWithRef, CSSProperties, ReactNode } from 'react'

export type DataGridRowId = string | number
export type DataGridMode = 'simple' | 'selection'

export type DataGridColumnLayout = {
  columnId: string
  header?: ReactNode
  /** Exposes the sort state of a column whose order is managed by the caller. */
  sortDirection?: AriaAttributes['aria-sort']
  align?: 'start' | 'center' | 'end'
  width?: CSSProperties['width']
}

export type DataGridColumn<Row extends object> = DataGridColumnLayout & (
  | { columnId: Extract<keyof Row, string>; renderCell?: (row: Row) => ReactNode }
  | { renderCell: (row: Row) => ReactNode }
)

export type DataGridProviderProps<Row extends object> = {
  tableData: readonly Row[]
  tableHeader: readonly DataGridColumn<Row>[]
  isLoading?: boolean
  isRefetching?: boolean
  isError?: boolean
  emptyComponent?: ReactNode
  compact?: boolean
  mode?: DataGridMode
  /** Defaults to the row's string or numeric id, then its index. Provide a stable ID for changing lists. */
  getRowId?: (row: Row) => DataGridRowId
  getRowLabel?: (row: Row) => string
  selectedRowIds?: readonly DataGridRowId[]
  defaultSelectedRowIds?: readonly DataGridRowId[]
  onSelectedRowIdsChange?: (ids: DataGridRowId[]) => void
}

export type DataGridTableProps = Omit<ComponentPropsWithRef<'table'>, 'children'>
export type DataGridProps<Row extends object> = DataGridProviderProps<Row> & DataGridTableProps
