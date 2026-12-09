import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useId, type ReactNode, type Ref } from 'react'

type ActionListProps = {
  title: string
  headingRef?: Ref<HTMLHeadingElement>
  summary?: ReactNode
  toolbar?: ReactNode
  footer?: ReactNode
  emptyMessage?: string
  children?: ReactNode
  className?: string
}

export function ActionList({ title, headingRef, summary, toolbar, footer, emptyMessage = 'No items.', children, className }: ActionListProps) {
  const headingId = useId()

  return (
    <section
      aria-labelledby={headingId}
      className={cn('flex min-w-0 flex-col rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault forced-colors:border-current', className)}
    >
      <header className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-DividerStrokeColorDefault px-4 py-3">
        <h2
          id={headingId}
          ref={headingRef}
          tabIndex={headingRef ? -1 : undefined}
          className="typography-subtitle wrap-anywhere focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
        >
          {title}
        </h2>
        {summary && <div className="typography-caption text-TextFillColorSecondary">{summary}</div>}
      </header>
      {toolbar && <div className="border-b border-DividerStrokeColorDefault px-4 py-2">{toolbar}</div>}
      {children == null
        ? <p className="flex-1 px-4 py-8 typography-body text-TextFillColorSecondary">{emptyMessage}</p>
        : <ul aria-labelledby={headingId} className="flex-1">{children}</ul>}
      {footer && <footer className="border-t border-DividerStrokeColorDefault px-4 py-2">{footer}</footer>}
    </section>
  )
}

const rowStyles = cva(
  'flex min-h-16 min-w-0 items-center gap-3 border-b border-DividerStrokeColorDefault px-4 py-2 last:border-b-0 motion-safe:transition-colors motion-safe:duration-[83ms] motion-safe:ease-linear',
  { variants: { selected: { true: 'bg-AccentFillColorDefault/10' } } },
)

type ActionListRowProps = {
  children: ReactNode
  leading?: ReactNode
  trailing?: ReactNode
  selected?: boolean
}

export function ActionListRow({ children, leading, trailing, selected }: ActionListRowProps) {
  return (
    <li className={rowStyles({ selected })}>
      {leading && <div className="flex shrink-0 items-center gap-2">{leading}</div>}
      <div className="min-w-0 flex-1 wrap-anywhere">{children}</div>
      {trailing && <div className="shrink-0">{trailing}</div>}
    </li>
  )
}
