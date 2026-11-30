import { createContext, useContext, type ReactNode } from 'react'
import type { CheckboxState } from '@/components/primitives/Checkbox'
import type { DataGridColumnLayout, DataGridRowId } from './dataGridTypes'

type DataGridRowState = {
  id: DataGridRowId
  label: string
  selected: boolean
}

type DataGridContextValue = {
  columns: readonly DataGridColumnLayout[]
  rows: readonly DataGridRowState[]
  compact: boolean
  state: 'ready' | 'loading' | 'error' | 'empty'
  isRefetching: boolean
  emptyComponent: ReactNode
  selectable: boolean
  allSelected: CheckboxState
  toggleAll: () => void
  toggleRow: (id: DataGridRowId) => void
  renderCell: (rowIndex: number, columnIndex: number) => ReactNode
}

export const DataGridContext = createContext<DataGridContextValue | null>(null)

export function useDataGrid() {
  const context = useContext(DataGridContext)
  if (!context) throw new Error('DataGrid parts must be rendered inside DataGrid.Provider.')
  return context
}
