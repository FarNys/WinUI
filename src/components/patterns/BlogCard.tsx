import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { useId } from 'react'
import { Link, type To } from '@/components/navigation'
import { Card, type CardTitleProps } from '@/components/blocks/Card'
import { Badge } from '@/components/primitives/Badge'

const cardLayout = cva('grid overflow-clip', {
  variants: {
    variant: {
      standard: '',
      featured: '@min-[30rem]:min-h-64 @min-[30rem]:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]',
      compact: '',
    },
  },
  defaultVariants: { variant: 'standard' },
})

export type BlogCardProps = VariantProps<typeof cardLayout> & {
  title: string
  to: To
  category?: string
  description?: string
  author?: string
  readingTime?: string
  image?: { src: string; alt: string }
  heading?: CardTitleProps['as']
  className?: string
}

export function BlogCard({
  title,
  to,
  category,
  description,
  author,
  readingTime,
  image,
  heading: Heading = 'h2',
  variant,
  className,
}: BlogCardProps) {
  const titleId = useId()
  const featured = variant === 'featured'
  const compact = variant === 'compact'

  return (
    <article aria-labelledby={titleId} className={cn('@container min-w-0', className)}>
      <Card className={cardLayout({ variant: image ? variant : undefined })}>
        {image && (
          <div className={cn(
            'relative aspect-video bg-SolidBackgroundFillColorBase',
            featured && '@min-[30rem]:aspect-auto',
            compact && 'aspect-[3/1]',
          )}>
            <img src={image.src} alt={image.alt} className="absolute inset-0 size-full object-cover" />
          </div>
        )}
        <div className={cn(
          'flex min-w-0 flex-col items-start justify-center gap-3 p-4 typography-body wrap-anywhere',
          featured && '@min-[30rem]:gap-4 @min-[30rem]:p-6',
          compact && 'gap-2',
        )}>
          {category && <Badge variant="tint" color="brand" size="xsmall">{category}</Badge>}
          <div className="space-y-2">
            <Heading
              id={titleId}
              className={cn(
                compact ? 'typography-body-large-strong' : 'typography-subtitle',
                featured && '@min-[30rem]:typography-title',
              )}
            >
              <Link
                to={to}
                className="rounded-sm underline decoration-TextFillColorSecondary/50 underline-offset-4 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary forced-colors:text-SystemColorHotlightColor"
              >
                {title}
              </Link>
            </Heading>
            {description && <p className="text-TextFillColorSecondary">{description}</p>}
          </div>
          {(author || readingTime) && (
            <div className="flex w-full flex-wrap gap-x-2 gap-y-1 border-t border-DividerStrokeColorDefault pt-3 typography-caption text-TextFillColorSecondary">
              {author && <span>{author}</span>}
              {readingTime && (
                <span className="inline-flex items-baseline gap-2">
                  {author && <span aria-hidden="true">·</span>}
                  {readingTime}
                </span>
              )}
            </div>
          )}
        </div>
      </Card>
    </article>
  )
}
