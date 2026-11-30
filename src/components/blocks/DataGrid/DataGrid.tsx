import { cn } from 'cn'
import type { ReactNode } from 'react'
import { ScrollView } from '@/components/primitives/ScrollView'
import { DataGridBody } from './DataGridBody'
import { DataGridHeader } from './DataGridHeader'
import { DataGridProvider } from './DataGridProvider'
import { DataGridStatus } from './DataGridStatus'
import { useDataGrid } from './dataGridContext'
import type { DataGridProps, DataGridTableProps } from './dataGridTypes'

export function DataGridTable({
  children,
  className,
  dir,
  'aria-label': label,
  'aria-labelledby': labelledBy,
  ...props
}: DataGridTableProps & { children?: ReactNode }) {
  const { state, isRefetching } = useDataGrid()

  return (
    <div className={cn('relative min-w-0 overflow-clip rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault typography-body text-TextFillColorPrimary', className)} dir={dir} data-state={state}>
      <ScrollView orientation="both" className="max-h-112 rounded-[inherit]" role="group" aria-label="Scrollable table" dir={dir}>
        <table
          {...props}
          aria-busy={state === 'loading' || isRefetching}
          aria-label={label ?? (labelledBy ? undefined : 'Data grid')}
          aria-labelledby={labelledBy}
          className="w-full border-separate border-spacing-0"
        >
          {children ?? <><DataGridHeader /><DataGridBody /></>}
        </table>
      </ScrollView>
      <DataGridStatus />
    </div>
  )
}

export function DataGridRoot<Row extends object>({
  tableData,
  tableHeader,
  isLoading,
  isRefetching,
  isError,
  emptyComponent,
  compact,
  mode,
  getRowId,
  getRowLabel,
  selectedRowIds,
  defaultSelectedRowIds,
  onSelectedRowIdsChange,
  ...tableProps
}: DataGridProps<Row>) {
  return (
    <DataGridProvider
      tableData={tableData}
      tableHeader={tableHeader}
      isLoading={isLoading}
      isRefetching={isRefetching}
      isError={isError}
      emptyComponent={emptyComponent}
      compact={compact}
      mode={mode}
      getRowId={getRowId}
      getRowLabel={getRowLabel}
      selectedRowIds={selectedRowIds}
      defaultSelectedRowIds={defaultSelectedRowIds}
      onSelectedRowIdsChange={onSelectedRowIdsChange}
    >
      <DataGridTable {...tableProps} />
    </DataGridProvider>
  )
}
