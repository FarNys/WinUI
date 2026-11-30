import { DataGridRoot, DataGridTable } from './DataGrid'
import { DataGridBody } from './DataGridBody'
import { DataGridHeader } from './DataGridHeader'
import { DataGridProvider } from './DataGridProvider'

export type { DataGridColumn, DataGridMode, DataGridProps, DataGridProviderProps, DataGridRowId, DataGridTableProps } from './dataGridTypes'
export { useTableCell, type TableCellData } from './tableCellContext'

export const DataGrid = Object.assign(DataGridRoot, {
  Root: DataGridRoot,
  Provider: DataGridProvider,
  Table: DataGridTable,
  Header: DataGridHeader,
  Body: DataGridBody,
})
