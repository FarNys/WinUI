export const dataGridPatternsSources = [
  { label: 'WinUI · TableView', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/table-view' },
  { label: 'WinUI Gallery · TableView sample', href: 'https://github.com/microsoft/WinUI-Gallery/tree/main/WinUIGallery/Samples/TableView' },
]

export type Release = {
  id: string
  name: string
  channel: 'Stable' | 'Preview' | 'Internal'
  shipDate: string
  builds: number
}

export const releases: readonly Release[] = [
  { id: '2.6.1', name: 'Atlas', channel: 'Stable', shipDate: '2026-09-10', builds: 8 },
  { id: '2.7.0', name: 'Beacon', channel: 'Preview', shipDate: '2026-10-08', builds: 12 },
  { id: '2.5.4', name: 'Cedar', channel: 'Stable', shipDate: '2026-08-20', builds: 3 },
  { id: '2.8.0', name: 'Delta', channel: 'Internal', shipDate: '2026-11-12', builds: 16 },
  { id: '2.7.1', name: 'Ember', channel: 'Preview', shipDate: '2026-10-22', builds: 5 },
]

export type Invoice = {
  id: string
  client: string
  issued: string
  amount: number
}

export const invoices: readonly Invoice[] = [
  { id: 'INV-1048', client: 'Northstar Studio', issued: '2026-09-12', amount: 1250 },
  { id: 'INV-1049', client: 'Borough Media', issued: '2026-09-15', amount: 360 },
  { id: 'INV-1050', client: 'Juniper Labs', issued: '2026-09-17', amount: 2750 },
  { id: 'INV-1051', client: 'Cinder Works', issued: '2026-09-20', amount: 890 },
  { id: 'INV-1052', client: 'Orbit Systems', issued: '2026-09-24', amount: 4200 },
]

export type Device = {
  id: string
  name: string
  location: string
  status: 'Online' | 'Offline' | 'Maintenance'
}

export const devices: readonly Device[] = [
  { id: 'DT-101', name: 'Design desktop', location: 'Studio A', status: 'Online' },
  { id: 'DT-102', name: 'Review station', location: 'Studio A', status: 'Online' },
  { id: 'DT-103', name: 'Build server', location: 'Server room', status: 'Maintenance' },
  { id: 'DT-104', name: 'Front desk terminal', location: 'Reception', status: 'Online' },
  { id: 'DT-105', name: 'Conference display', location: 'Meeting room', status: 'Offline' },
  { id: 'DT-106', name: 'QA laptop', location: 'Test lab', status: 'Online' },
  { id: 'DT-107', name: 'Backup server', location: 'Server room', status: 'Online' },
  { id: 'DT-108', name: 'Print station', location: 'Studio B', status: 'Offline' },
  { id: 'DT-109', name: 'Video workstation', location: 'Studio B', status: 'Online' },
  { id: 'DT-110', name: 'Loaner laptop', location: 'Reception', status: 'Maintenance' },
  { id: 'DT-111', name: 'Mobile test bench', location: 'Test lab', status: 'Online' },
  { id: 'DT-112', name: 'Lobby display', location: 'Reception', status: 'Online' },
]

export const sortExample = `const [sortDirection, setSortDirection] = useState<'ascending' | 'descending'>('ascending')
const sortedRows = rows.toSorted((a, b) => (
  sortDirection === 'ascending' ? a.builds - b.builds : b.builds - a.builds
))

<DataGrid
  aria-label="Release builds"
  tableData={sortedRows}
  tableHeader={[{
    columnId: 'builds',
    align: 'end',
    sortDirection,
    header: (
      <Button variant="subtle" onClick={() => setSortDirection(
        (current) => current === 'ascending' ? 'descending' : 'ascending',
      )}>
        Builds {sortDirection === 'ascending' ? '↑' : '↓'}
      </Button>
    ),
  }]}
/>`

export const columnActionsExample = `const [hidden, setHidden] = useState<string[]>([])
const visibleColumns = columns.filter(({ columnId }) => !hidden.includes(columnId))

// Render the menu in a column's header and pass visibleColumns to DataGrid.
<DropDownButton.Root>
  <DropDownButton.Trigger size="small" variant="subtle">Client</DropDownButton.Trigger>
  <DropDownButton.Content>
    <DropDownButton.Item onClick={() => setSort({ key: 'client', direction: 'ascending' })}>
      Sort ascending
    </DropDownButton.Item>
    <DropDownButton.Item onClick={() => setHidden((current) => [...current, 'client'])}>
      Hide column
    </DropDownButton.Item>
  </DropDownButton.Content>
</DropDownButton.Root>`

export const densityExample = `const [compact, setCompact] = useState(false)
const [selectedIds, setSelectedIds] = useState<DataGridRowId[]>([])

<ToggleSwitch checked={compact} onCheckedChange={setCompact} onLabel={null} offLabel={null}>
  Compact rows
</ToggleSwitch>
<DataGrid
  aria-label="Device inventory"
  compact={compact}
  mode="selection"
  tableData={pageRows}
  tableHeader={deviceColumns}
  getRowLabel={(row) => row.name}
  selectedRowIds={selectedIds}
  onSelectedRowIdsChange={setSelectedIds}
/>`
