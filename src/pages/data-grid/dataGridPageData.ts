export type WorkItem = {
  id: string
  title: string
  owner: string
  status: 'In progress' | 'In review' | 'Done'
  points: number
}

export const workItems: readonly WorkItem[] = [
  { id: 'UI-120', title: 'Update navigation labels', owner: 'Alex Lee', status: 'In progress', points: 3 },
  { id: 'UI-121', title: 'Review keyboard shortcuts', owner: 'Maya Chen', status: 'In review', points: 5 },
  { id: 'UI-122', title: 'Publish release notes', owner: 'Sam Rivera', status: 'Done', points: 2 },
  { id: 'UI-123', title: 'Check dark theme contrast', owner: 'Jamie Park', status: 'Done', points: 0 },
]

export const dataGridStates = [
  { value: 'ready', label: 'Ready' },
  { value: 'loading', label: 'Loading' },
  { value: 'refetching', label: 'Refreshing' },
  { value: 'error', label: 'Error' },
  { value: 'empty', label: 'Empty' },
] as const

export const dataGridSource = 'https://www.w3.org/WAI/tutorials/tables/one-header/'

export const dataGridExample = `import { DataGrid, useTableCell, type DataGridColumn } from '@/components/blocks/DataGrid'
import { Badge } from '@/components/primitives/Badge'

const items = [
  { id: 'UI-120', title: 'Update navigation labels', status: 'In progress' },
  { id: 'UI-122', title: 'Publish release notes', status: 'Done' },
]

type WorkItem = (typeof items)[number]

function Status() {
  const { value } = useTableCell<WorkItem['status']>()
  return <Badge variant="tint">{value}</Badge>
}

const columns: DataGridColumn<WorkItem>[] = [
  { columnId: 'title', header: 'Work item' },
  {
    columnId: 'status',
    header: 'Status',
    renderCell: () => <Status />,
  },
]

<DataGrid
  aria-label="Work items"
  tableData={items}
  tableHeader={columns}
  mode="selection"
  compact
  getRowLabel={(row) => row.title}
  onSelectedRowIdsChange={(ids) => console.log(ids)}
  emptyComponent="There are no work items."
/>

// Compose the table parts when you need direct access to the layout.
<DataGrid.Provider tableData={items} tableHeader={columns}>
  <DataGrid.Table aria-label="Work items">
    <DataGrid.Header />
    <DataGrid.Body />
  </DataGrid.Table>
</DataGrid.Provider>`
