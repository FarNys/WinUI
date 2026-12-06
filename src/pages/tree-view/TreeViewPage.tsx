import { GalleryHeader } from '@/pages/GalleryHeader'
import { GalleryExample } from '@/pages/CodeExample'
import { TreeView } from '@/components/blocks/TreeView'
import { projectFiles, sizeNodes, treeViewExample, treeViewSizes, treeViewSources } from './treeViewPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

export function TreeViewPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="TreeView"
        description="Browse and select items in a hierarchy. Expand a branch to see the items it contains."
        sources={treeViewSources}
      />

      <section aria-labelledby="tree-view-example">
        <h2 id="tree-view-example" className="typography-subtitle">Project files</h2>
        <p id="tree-view-instructions" className="mt-1 mb-4 max-w-2xl typography-body text-TextFillColorSecondary">
          Click a chevron to expand or collapse a branch. Use the arrow keys to move through the tree and Enter or Space to select an item.
        </p>
        <div className={`${surface} p-3 sm:p-4`}>
          <TreeView
            aria-labelledby="tree-view-example"
            aria-describedby="tree-view-instructions"
            nodes={projectFiles}
            defaultExpandedIds={['design']}
            defaultSelectedId="brief"
            className="max-w-lg"
          />
        </div>
      </section>

      <section aria-labelledby="tree-view-sizes">
        <h2 id="tree-view-sizes" className="mb-4 typography-subtitle">Sizes</h2>
        <ul className={`${surface} grid gap-3 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4`}>
          {treeViewSizes.map(({ value, label, height }) => (
            <li key={value} className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-2">
              <p className="px-2 typography-caption text-TextFillColorSecondary">{label} · {height} px</p>
              <TreeView aria-label={`${label} tree`} nodes={sizeNodes} size={value} />
            </li>
          ))}
        </ul>
      </section>

      <GalleryExample>{treeViewExample}</GalleryExample>
    </div>
  )
}
