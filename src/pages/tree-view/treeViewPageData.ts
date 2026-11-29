import type { TreeViewNode, TreeViewProps } from '../../components/winui/blocks/TreeView'

export const projectFiles: readonly TreeViewNode[] = [
  {
    id: 'design',
    label: 'Design',
    children: [
      { id: 'brief', label: 'Project brief' },
      {
        id: 'foundations',
        label: 'Foundations',
        children: [
          { id: 'colors', label: 'Colors' },
          { id: 'typography', label: 'Typography' },
        ],
      },
      { id: 'screens', label: 'Screens' },
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering',
    children: [
      { id: 'components', label: 'Components' },
      { id: 'release-notes', label: 'Release notes' },
    ],
  },
  { id: 'archive', label: 'Archive', disabled: true },
]

export const sizeNodes: readonly TreeViewNode[] = [
  { id: 'docs', label: 'Documents', children: [{ id: 'guide', label: 'Getting started' }] },
]

export const treeViewSizes = [
  { value: 'xsmall', label: 'Extra small', height: 24 },
  { value: 'small', label: 'Small', height: 28 },
  { value: 'medium', label: 'Medium', height: 32 },
  { value: 'large', label: 'Large', height: 40 },
] as const satisfies ReadonlyArray<{ value: TreeViewProps['size']; label: string; height: number }>

export const treeViewSources = [
  { label: 'WinUI Gallery', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/TreeView/TreeViewPage.xaml' },
  { label: 'TreeView guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/controls/tree-view' },
]

export const treeViewExample = `import { TreeView } from './components/winui/blocks/TreeView'

const nodes = [
  {
    id: 'design',
    label: 'Design',
    children: [{ id: 'brief', label: 'Project brief' }],
  },
  { id: 'archive', label: 'Archive', disabled: true },
]

<TreeView
  aria-label="Project files"
  nodes={nodes}
  defaultExpandedIds={['design']}
  defaultSelectedId="brief"
/>`
