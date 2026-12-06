import { cn } from 'cn'
import type { ReactNode } from 'react'
import { ScrollView } from '@/components/primitives/ScrollView'

export function CodeExample({ children, className, preClassName, label = 'React example' }: {
  children: string
  className?: string
  preClassName?: string
  label?: string
}) {
  return (
    <ScrollView orientation="horizontal" aria-label={label} className={cn('rounded-sm bg-SolidBackgroundFillColorBase', className)}>
      <pre className={cn('p-3 text-xs/5', preClassName)}><code>{children}</code></pre>
    </ScrollView>
  )
}

export function GalleryExample({ children, notes, summary = 'React example', preClassName }: {
  children: string
  notes?: ReactNode
  summary?: string
  preClassName?: string
}) {
  return (
    <details className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault typography-body">
      <summary className="cursor-pointer rounded-lg px-4 py-3 typography-body-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
        {summary}
      </summary>
      <div className="min-w-0 space-y-3 px-4 pb-4">
        {notes}
        <CodeExample preClassName={preClassName}>{children}</CodeExample>
      </div>
    </details>
  )
}
