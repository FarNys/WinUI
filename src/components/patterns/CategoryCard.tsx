import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { useId, type ReactNode } from 'react'
import { Link, type To } from '@/components/navigation'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'

const cardStyles = cva([
  'flex h-full min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault text-TextFillColorPrimary',
  'hover:bg-ControlFillColorSecondary active:bg-ControlFillColorTertiary motion-safe:transition-colors motion-safe:duration-[83ms] motion-safe:ease-linear',
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter',
], {
  variants: {
    variant: {
      image: 'flex-col',
      tile: 'flex-col gap-3 p-4',
      compact: 'items-center gap-3 px-3 py-2',
    },
  },
})

export type CategoryCardProps = {
  to: To
  title: string
  description?: string
  className?: string
} & (
  | { variant: 'image'; image: string }
  | { variant?: 'tile' | 'compact'; icon: ReactNode }
)

export function CategoryCard(props: CategoryCardProps) {
  const { to, title, description, variant = 'tile', className } = props
  const titleId = useId()
  const descriptionId = useId()

  return (
    <Link
      to={to}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className={cn(cardStyles({ variant }), className)}
    >
      {props.variant === 'image' ? (
        <img src={props.image} alt="" className="aspect-video w-full rounded-t-[inherit] bg-ControlAltFillColorSecondary object-cover" />
      ) : (
        <span
          aria-hidden="true"
          className={cn(
            'grid shrink-0 place-items-center rounded-md bg-ControlAltFillColorSecondary text-AccentTextFillColorPrimary',
            variant === 'compact' ? 'size-8' : 'size-10',
          )}
        >
          {props.icon}
        </span>
      )}
      <span className={cn('flex min-w-0 flex-1 items-center gap-3', variant === 'image' && 'p-4')}>
        <span className="min-w-0 flex-1 wrap-anywhere">
          <span id={titleId} className={cn('block', variant === 'compact' ? 'typography-body-strong' : 'typography-body-large-strong')}>
            {title}
          </span>
          {description && (
            <span id={descriptionId} className="mt-1 block typography-body text-TextFillColorSecondary">
              {description}
            </span>
          )}
        </span>
        <ChevronDownIcon className="shrink-0 -rotate-90 text-TextFillColorSecondary rtl:rotate-90" />
      </span>
    </Link>
  )
}
