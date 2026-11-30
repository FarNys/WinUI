import { Collapsible } from '@base-ui/react/collapsible'
import { cn } from 'cn'
import { useId, useMemo, useRef, useState, type ComponentPropsWithRef, type KeyboardEvent, type ReactNode } from 'react'
import { DisclosureChevron, DisclosurePanel } from '@/components/blocks/disclosure'
import { listViewItemStyles, type ListViewItemVariants } from '@/components/blocks/ListView/listViewItemStyles'

export interface TreeViewNode {
  /** A unique ID within this tree. */
  id: string
  label: string
  icon?: ReactNode
  children?: readonly TreeViewNode[]
  disabled?: boolean
}

type TreeViewSize = NonNullable<ListViewItemVariants['size']>

export type TreeViewProps = Omit<ComponentPropsWithRef<'div'>, 'children' | 'role' | 'tabIndex' | 'aria-activedescendant'> & {
  nodes: readonly TreeViewNode[]
  size?: TreeViewSize
  expandedIds?: readonly string[]
  defaultExpandedIds?: readonly string[]
  onExpandedChange?: (ids: string[]) => void
  selectedId?: string | null
  defaultSelectedId?: string | null
  onSelectedChange?: (id: string) => void
}

type VisibleNode = { node: TreeViewNode; path: readonly string[]; disabled: boolean }

const emptyIds: readonly string[] = []

function getVisibleNodes(nodes: readonly TreeViewNode[], expandedIds: ReadonlySet<string>) {
  const items: VisibleNode[] = []
  const byId = new Map<string, VisibleNode>()

  function visit(siblings: readonly TreeViewNode[], ancestors: readonly string[], parentDisabled: boolean) {
    for (const node of siblings) {
      const item = { node, path: [node.id, ...ancestors], disabled: parentDisabled || !!node.disabled }
      items.push(item)
      byId.set(node.id, item)

      if (node.children && expandedIds.has(node.id)) {
        visit(node.children, item.path, item.disabled)
      }
    }
  }

  visit(nodes, [], false)
  return { items, byId }
}

type TreeViewRowsProps = {
  nodes: readonly TreeViewNode[]
  level?: number
  parentDisabled?: boolean
  tree: {
    size: TreeViewSize
    expandedIds: ReadonlySet<string>
    selectedId: string | null
    activeId?: string
    itemId: (id: string) => string
    onRowClick: (id: string, root: HTMLElement, toggle: boolean) => void
  }
}

function TreeViewRows({ nodes, level = 1, parentDisabled = false, tree }: TreeViewRowsProps) {
  return nodes.map(({ id, label, icon, children, disabled }) => {
    const itemId = tree.itemId(id)
    const isDisabled = parentDisabled || !!disabled
    const selected = tree.selectedId === id
    const isBranch = children != null && children.length > 0
    const open = isBranch && tree.expandedIds.has(id)

    return (
      <div
        key={id}
        id={itemId}
        role="treeitem"
        aria-label={label}
        aria-expanded={isBranch ? open : undefined}
        aria-selected={selected}
        aria-disabled={isDisabled || undefined}
      >
        <div
          data-tree-row=""
          data-active={tree.activeId === id ? '' : undefined}
          data-disabled={isDisabled ? '' : undefined}
          data-checked={selected ? '' : undefined}
          className={cn(
            listViewItemStyles({ size: tree.size }),
            'gap-2 before:start-1 outline-offset-[-2px] group-focus-visible/tree:data-active:outline-2 group-focus-visible/tree:data-active:outline-FocusStrokeColorOuter',
          )}
          style={{ paddingInlineStart: `calc(var(--spacing) * ${2 + (level - 1) * 4})` }}
          onClick={(event) => {
            const root = event.currentTarget.closest<HTMLElement>('[role="tree"]')
            const toggleBranch = event.target instanceof Element && event.target.closest('[data-tree-toggle]') != null
            if (root) tree.onRowClick(id, root, toggleBranch)
          }}
        >
          <span
            aria-hidden="true"
            data-tree-toggle={isBranch ? '' : undefined}
            className={cn('inline-flex w-6 shrink-0 self-stretch items-center justify-center rtl:-scale-x-100', tree.size === 'large' ? '-my-2' : '-my-1')}
          >
            {isBranch && <DisclosureChevron open={open} closedAngle={-90} openAngle={0} />}
          </span>
          {icon != null && <span aria-hidden="true" className="inline-flex size-4 shrink-0 [&>*]:size-full">{icon}</span>}
          <span className="min-w-0 wrap-anywhere">{label}</span>
        </div>
        {isBranch && (
          <Collapsible.Root open={open} role="presentation">
            <Collapsible.Panel role="group" render={(props) => (
              <DisclosurePanel {...props} open={open}>
                <TreeViewRows nodes={children} level={level + 1} parentDisabled={isDisabled} tree={tree} />
              </DisclosurePanel>
            )} />
          </Collapsible.Root>
        )}
      </div>
    )
  })
}

export function TreeView({
  nodes,
  size = 'medium',
  expandedIds: controlledExpandedIds,
  defaultExpandedIds = emptyIds,
  onExpandedChange,
  selectedId: controlledSelectedId,
  defaultSelectedId = null,
  onSelectedChange,
  className,
  onKeyDown,
  onBlur,
  ...props
}: TreeViewProps) {
  const treeId = useId()
  const [uncontrolledExpandedIds, setExpandedIds] = useState(defaultExpandedIds)
  const [uncontrolledSelectedId, setSelectedId] = useState(defaultSelectedId)
  const [activePath, setActivePath] = useState<readonly string[]>(emptyIds)
  const search = useRef({ text: '', time: 0 })

  const selectedId = controlledSelectedId === undefined ? uncontrolledSelectedId : controlledSelectedId
  const expandedIds = controlledExpandedIds ?? uncontrolledExpandedIds
  const { expanded, items, byId } = useMemo(() => {
    const expanded = new Set(expandedIds)
    return { expanded, ...getVisibleNodes(nodes, expanded) }
  }, [expandedIds, nodes])

  const active = activePath.map((id) => byId.get(id)).find((item) => item !== undefined)
    ?? (selectedId == null ? undefined : byId.get(selectedId))
    ?? items[0]
  const activeId = active?.node.id

  function itemId(id: string) {
    return `${treeId}-item-${encodeURIComponent(id)}`
  }

  function select(item: VisibleNode) {
    if (item.disabled || selectedId === item.node.id) return
    if (controlledSelectedId === undefined) setSelectedId(item.node.id)
    onSelectedChange?.(item.node.id)
  }

  function toggle(item: VisibleNode) {
    if (item.disabled) return
    const id = item.node.id
    const next = expanded.has(id) ? expandedIds.filter((value) => value !== id) : [...expandedIds, id]
    if (controlledExpandedIds === undefined) setExpandedIds(next)
    onExpandedChange?.(next)
  }

  function handleRowClick(id: string, root: HTMLElement, toggleBranch: boolean) {
    const item = byId.get(id)
    if (!item) return

    root.focus({ preventScroll: true })
    setActivePath(item.path)
    if (toggleBranch) toggle(item)
    else select(item)
  }

  function handleKeyDown(event: KeyboardEvent<HTMLDivElement>) {
    onKeyDown?.(event)
    if (!active || event.defaultPrevented || event.target !== event.currentTarget) return
    if (event.altKey || event.ctrlKey || event.metaKey || event.nativeEvent.isComposing) return

    const index = items.indexOf(active)
    const rtl = getComputedStyle(event.currentTarget).direction === 'rtl'
    const expandKey = rtl ? 'ArrowLeft' : 'ArrowRight'
    const collapseKey = rtl ? 'ArrowRight' : 'ArrowLeft'
    const firstChild = active.node.children?.[0]
    const open = expanded.has(active.node.id)
    let next: VisibleNode | undefined

    switch (event.key) {
      case 'ArrowUp':
        next = items[index - 1]
        break
      case 'ArrowDown':
        next = items[index + 1]
        break
      case 'Home':
        next = items[0]
        break
      case 'End':
        next = items.at(-1)
        break
      case expandKey:
        if (firstChild && open) next = byId.get(firstChild.id)
        else if (firstChild) toggle(active)
        break
      case collapseKey:
        if (firstChild && open && !active.disabled) toggle(active)
        else if (active.path[1] !== undefined) next = byId.get(active.path[1])
        break
      case ' ':
      case 'Enter':
        select(active)
        break
      default: {
        if (event.key.length !== 1) return
        const time = performance.now()
        const letter = event.key.toLocaleLowerCase()
        const prefix = time - search.current.time < 500 ? search.current.text + letter : letter
        search.current = { text: prefix, time }
        const query = [...prefix].every((character) => character === letter) ? letter : prefix
        next = [...items.slice(index + 1), ...items.slice(0, index + 1)]
          .find(({ node }) => node.label.toLocaleLowerCase().startsWith(query))
      }
    }

    event.preventDefault()
    if (next) {
      setActivePath(next.path)
      event.currentTarget.ownerDocument.getElementById(itemId(next.node.id))
        ?.firstElementChild?.scrollIntoView({ block: 'nearest', inline: 'nearest' })
    }
  }

  return (
    <div
      {...props}
      role="tree"
      tabIndex={items.length > 0 ? 0 : undefined}
      aria-activedescendant={activeId === undefined ? undefined : itemId(activeId)}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        onBlur?.(event)
        setActivePath(emptyIds)
        search.current = { text: '', time: 0 }
      }}
      className={cn('group/tree min-w-0 focus-visible:outline-none', className)}
    >
      <TreeViewRows nodes={nodes} tree={{ size, expandedIds: expanded, selectedId, activeId, itemId, onRowClick: handleRowClick }} />
    </div>
  )
}
