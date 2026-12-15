import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from 'cn'
import { createContext, useContext, type ComponentPropsWithRef, type ReactNode } from 'react'
import { Link, type To } from '@/components/navigation'
import { ChevronDownIcon } from '@/components/icons/ChevronDownIcon'

const itemStyles = cva(
  'inline-flex min-w-0 items-center gap-2 rounded-sm',
  {
    variants: {
      size: {
        xsmall: 'min-h-control-xsmall px-2 py-1 typography-caption',
        small: 'min-h-control-small px-2 py-1 typography-body',
        medium: 'min-h-control-medium px-3 py-1 typography-body',
        large: 'min-h-control-large px-4 py-2 typography-body',
      },
    },
    defaultVariants: { size: 'medium' },
  },
)

const linkStyles = 'text-AccentTextFillColorPrimary hover:bg-SubtleFillColorSecondary hover:text-AccentTextFillColorSecondary active:bg-SubtleFillColorTertiary active:text-AccentTextFillColorTertiary focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter forced-colors:text-SystemColorHotlightColor'

export type BreadcrumbSize = NonNullable<VariantProps<typeof itemStyles>['size']>
const BreadcrumbSizeContext = createContext<BreadcrumbSize>('medium')

export type BreadcrumbRootProps = ComponentPropsWithRef<'nav'> & { size?: BreadcrumbSize }

export function BreadcrumbRoot({
  size = 'medium',
  'aria-label': label,
  'aria-labelledby': labelledBy,
  className,
  children,
  ...props
}: BreadcrumbRootProps) {
  return (
    <BreadcrumbSizeContext.Provider value={size}>
      <nav {...props} aria-label={label ?? (labelledBy ? undefined : 'Breadcrumb')} aria-labelledby={labelledBy} className={cn('min-w-0', className)}>
        <ol className="flex flex-wrap items-center gap-1">{children}</ol>
      </nav>
    </BreadcrumbSizeContext.Provider>
  )
}

function BreadcrumbEntry({ children }: { children: ReactNode }) {
  return (
    <li className="group/breadcrumb-entry flex min-w-0 max-w-full items-center gap-1">
      <ChevronDownIcon className="size-3 shrink-0 -rotate-90 text-TextFillColorSecondary group-first/breadcrumb-entry:hidden rtl:rotate-90" />
      {children}
    </li>
  )
}

type BreadcrumbLabelProps = { icon?: ReactNode; children: ReactNode }

function BreadcrumbLabel({ icon, children }: BreadcrumbLabelProps) {
  return (
    <>
      {icon && <span aria-hidden="true" className="flex size-4 shrink-0 items-center justify-center [&>svg]:size-full">{icon}</span>}
      <span className="min-w-0 wrap-anywhere">{children}</span>
    </>
  )
}

type BreadcrumbDestination = { to: To; href?: never } | { href: string; to?: never }

export type BreadcrumbItemProps = Omit<ComponentPropsWithRef<'a'>, 'href' | 'aria-current'> & BreadcrumbDestination & BreadcrumbLabelProps

export function BreadcrumbItem({ to, href, icon, className, children, ...props }: BreadcrumbItemProps) {
  const size = useContext(BreadcrumbSizeContext)
  const classes = cn(itemStyles({ size }), linkStyles, className)
  const label = <BreadcrumbLabel icon={icon}>{children}</BreadcrumbLabel>

  return (
    <BreadcrumbEntry>
      {to === undefined
        ? <a {...props} href={href} className={classes}>{label}</a>
        : <Link {...props} to={to} className={classes}>{label}</Link>}
    </BreadcrumbEntry>
  )
}

export type BreadcrumbCurrentProps = Omit<ComponentPropsWithRef<'span'>, 'aria-current'> & BreadcrumbLabelProps

export function BreadcrumbCurrent({ icon, className, children, ...props }: BreadcrumbCurrentProps) {
  const size = useContext(BreadcrumbSizeContext)

  return (
    <BreadcrumbEntry>
      <span {...props} aria-current="page" className={cn(itemStyles({ size }), 'font-semibold text-TextFillColorPrimary', className)}>
        <BreadcrumbLabel icon={icon}>{children}</BreadcrumbLabel>
      </span>
    </BreadcrumbEntry>
  )
}
