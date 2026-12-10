import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import type { CSSProperties, ReactNode } from 'react'
import { useDataGrid } from './dataGridContext'
import type { DataGridColumnLayout } from './dataGridTypes'

const cellStyles = cva('border-DividerStrokeColorDefault align-middle', {
  variants: {
    compact: {
      true: 'px-3 py-1',
      false: 'px-4 py-2',
    },
    align: {
      start: 'text-start',
      center: 'text-center',
      end: 'text-end',
    },
  },
  defaultVariants: { align: 'start' },
})

export function DataGridCell({ header, align, width, sortDirection, className, children }: {
  header?: boolean
  align?: DataGridColumnLayout['align']
  width?: CSSProperties['width']
  sortDirection?: DataGridColumnLayout['sortDirection']
  className?: string
  children: ReactNode
}) {
  const { compact } = useDataGrid()
  const classes = cn(cellStyles({ compact, align }), className)

  if (header) return <th scope="col" aria-sort={sortDirection} className={classes} style={{ width }}>{children}</th>
  return <td className={classes}>{children}</td>
}
