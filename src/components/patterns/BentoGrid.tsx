import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import type { ComponentProps } from 'react'
import { Card, type CardProps } from '@/components/blocks/Card'

const gridStyles = cva('grid min-w-0 grid-cols-1 gap-3 @min-[30rem]/bento:grid-cols-2', {
  variants: {
    columns: {
      3: '@min-[48rem]/bento:grid-cols-3',
      4: '@min-[48rem]/bento:grid-cols-4',
    },
  },
  defaultVariants: { columns: 3 },
})

const tileStyles = cva('min-w-0 wrap-anywhere', {
  variants: {
    wide: { true: '@min-[30rem]/bento:col-span-2' },
    tall: { true: '@min-[48rem]/bento:row-span-2' },
  },
})

export type BentoGridProps = ComponentProps<'div'> & VariantProps<typeof gridStyles>
export type BentoTileProps = CardProps & VariantProps<typeof tileStyles>

export function BentoGrid({ columns, className, ...props }: BentoGridProps) {
  return (
    <div className="@container/bento min-w-0">
      <div {...props} className={cn(gridStyles({ columns }), className)} />
    </div>
  )
}

export function BentoTile({ wide, tall, className, ...props }: BentoTileProps) {
  return <Card {...props} className={cn(tileStyles({ wide, tall }), className)} />
}

BentoGrid.Tile = BentoTile
