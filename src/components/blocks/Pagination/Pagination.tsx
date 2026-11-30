import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, useState, type ComponentPropsWithRef } from 'react'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'
import { MoreHorizontalIcon } from '@/components/icons/MoreHorizontalIcon'
import { Button, type ButtonProps } from '@/components/primitives/Button'

const pageButtonStyles = cva('px-1 tabular-nums aria-[current=page]:forced-colors:border-SystemColorHighlightColor', {
  variants: {
    size: {
      xsmall: 'min-w-control-xsmall',
      small: 'min-w-control-small',
      medium: 'min-w-control-medium',
      large: 'min-w-control-large',
    },
  },
})

export type PaginationSize = NonNullable<VariantProps<typeof pageButtonStyles>['size']>

type PaginationState = {
  page: number
  pageCount: number
  size: PaginationSize
  disabled: boolean
  selectPage: (page: number) => void
}

const PaginationContext = createContext<PaginationState | null>(null)

function usePagination() {
  const context = useContext(PaginationContext)
  if (!context) throw new Error('Pagination controls must be inside Pagination.Root.')
  return context
}

type PageItem = number | 'start-gap' | 'end-gap'

function getPageItems(page: number, pageCount: number): PageItem[] {
  if (pageCount <= 7) return Array.from({ length: pageCount }, (_, index) => index + 1)
  if (page <= 4) return [1, 2, 3, 4, 5, 'end-gap', pageCount]
  if (page >= pageCount - 3) {
    return [1, 'start-gap', pageCount - 4, pageCount - 3, pageCount - 2, pageCount - 1, pageCount]
  }
  return [1, 'start-gap', page - 1, page, page + 1, 'end-gap', pageCount]
}

export type PaginationRootProps = ComponentPropsWithRef<'nav'> & {
  /** Total pages. Zero hides the pager. */
  pageCount: number
  /** The current page, starting at 1. */
  page?: number
  defaultPage?: number
  onPageChange?: (page: number) => void
  size?: PaginationSize
  disabled?: boolean
}

export function PaginationRoot({
  pageCount,
  page: controlledPage,
  defaultPage = 1,
  onPageChange,
  size = 'medium',
  disabled = false,
  className,
  children,
  'aria-label': label = 'Pagination',
  ...props
}: PaginationRootProps) {
  const [uncontrolledPage, setUncontrolledPage] = useState(defaultPage)
  const total = Number.isFinite(pageCount) ? Math.min(Number.MAX_SAFE_INTEGER, Math.trunc(pageCount)) : 0
  if (total < 1) return null

  const requestedPage = controlledPage ?? uncontrolledPage
  const page = Number.isFinite(requestedPage) ? Math.max(1, Math.min(total, Math.trunc(requestedPage))) : 1
  if (controlledPage === undefined && page !== uncontrolledPage) setUncontrolledPage(page)

  function selectPage(nextPage: number) {
    if (disabled || nextPage === page || nextPage < 1 || nextPage > total) return
    if (controlledPage === undefined) setUncontrolledPage(nextPage)
    onPageChange?.(nextPage)
  }

  return (
    <PaginationContext.Provider value={{ page, pageCount: total, size, disabled, selectPage }}>
      <nav {...props} aria-label={label} className={cn('flex min-w-0 items-center gap-1', className)}>
        {children ?? (
          <>
            <PaginationPrevious />
            <PaginationPages />
            <PaginationNext />
          </>
        )}
      </nav>
    </PaginationContext.Provider>
  )
}

export type PaginationPagesProps = {
  formatPage?: (page: number) => string
  pageLabel?: (page: number) => string
}

export function PaginationPages({
  formatPage = String,
  pageLabel = (page) => `Page ${formatPage(page)}`,
}: PaginationPagesProps) {
  const { page, pageCount, size, disabled, selectPage } = usePagination()

  return (
    <div className="flex min-w-0 flex-wrap items-center justify-center gap-1">
      {getPageItems(page, pageCount).map((item) => {
        if (typeof item !== 'number') {
          return <MoreHorizontalIcon key={item} className="shrink-0 text-TextFillColorSecondary" />
        }

        return (
          <Button
            key={item}
            size={size}
            variant={item === page ? 'accent' : 'subtle'}
            disabled={disabled}
            aria-current={item === page ? 'page' : undefined}
            aria-label={pageLabel(item)}
            className={pageButtonStyles({ size })}
            onClick={() => selectPage(item)}
          >
            {formatPage(item)}
          </Button>
        )
      })}
    </div>
  )
}

export type PaginationStepProps = Pick<ButtonProps, 'className' | 'ref' | 'aria-label' | 'aria-controls'>

function PaginationStep({ direction, 'aria-label': label, className, ...props }: PaginationStepProps & {
  direction: 'previous' | 'next'
}) {
  const { page, pageCount, size, disabled, selectPage } = usePagination()
  const previous = direction === 'previous'
  // Keep focus on the step button when it reaches the first or last page.
  const atBoundary = previous ? page === 1 : page === pageCount

  return (
    <Button
      {...props}
      variant="subtle"
      size={size}
      disabled={disabled}
      aria-disabled={atBoundary && !disabled ? true : undefined}
      aria-label={label ?? (previous ? 'Previous page' : 'Next page')}
      tabIndex={atBoundary ? -1 : undefined}
      className={cn(
        'aria-disabled:[--button-text:var(--color-TextFillColorDisabled)]',
        'aria-disabled:[--button-pressed-text:var(--color-TextFillColorDisabled)]',
        'aria-disabled:[--button-hover-fill:var(--color-SubtleFillColorTransparent)]',
        'aria-disabled:[--button-pressed-fill:var(--color-SubtleFillColorTransparent)]',
        'forced-colors:aria-disabled:border-SystemColorGrayTextColor forced-colors:aria-disabled:[forced-color-adjust:none]',
        'forced-colors:aria-disabled:[--button-text:var(--color-SystemColorGrayTextColor)]',
        'forced-colors:aria-disabled:[--button-pressed-text:var(--color-SystemColorGrayTextColor)]',
        className,
      )}
      icon={<ChevronDownIcon className={previous ? 'rotate-90 rtl:-rotate-90' : '-rotate-90 rtl:rotate-90'} />}
      onClick={() => selectPage(page + (previous ? -1 : 1))}
    />
  )
}

export function PaginationPrevious(props: PaginationStepProps) {
  return <PaginationStep {...props} direction="previous" />
}

export function PaginationNext(props: PaginationStepProps) {
  return <PaginationStep {...props} direction="next" />
}
