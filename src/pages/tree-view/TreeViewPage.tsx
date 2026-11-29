import { TreeView } from '../../components/winui/blocks/TreeView'
import { projectFiles, sizeNodes, treeViewExample, treeViewSizes, treeViewSources } from './treeViewPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const sourceLink = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

export function TreeViewPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">TreeView</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Browse and select items in a hierarchy. Expand a branch to see the items it contains.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {treeViewSources.map(({ label, href }) => <a key={href} className={sourceLink} href={href}>{label}</a>)}
        </div>
      </header>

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

      <details className={`${surface} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">React example</summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5"><code>{treeViewExample}</code></pre>
      </details>
    </div>
  )
}
