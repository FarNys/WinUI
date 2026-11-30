import { createContext, useContext } from 'react'

export type TableCellData<Value = unknown, Row extends object = object> = {
  /** The raw value at columnId. Computed columns may have no backing value. */
  value: Value
  row: Row
  columnId: string
}

export const TableCellContext = createContext<TableCellData | null>(null)

/** Read the current cell from a component returned by renderCell. */
export function useTableCell<Value = unknown, Row extends object = object>(): TableCellData<Value, Row> {
  const cell = useContext(TableCellContext)
  if (!cell) throw new Error('useTableCell must be used inside a component rendered by a DataGrid cell.')
  return cell as TableCellData<Value, Row>
}
