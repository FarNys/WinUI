import { cva } from 'class-variance-authority'
import { cn } from 'cn'
import { motion, useReducedMotion } from 'motion/react'
import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'
import { CheckIcon } from '@/components/icons/CheckIcon'
import { Button } from '@/components/primitives/Button'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'
import { TextBox } from '@/components/primitives/TextBox'

type FooterLink = { label: ReactNode } & (
  { to: string; href?: never } | { href: string; to?: never }
)

type FooterLinkGroup = { label: string; links: readonly FooterLink[] }

export type FooterProps = ComponentPropsWithRef<'footer'> & {
  brand: ReactNode
  description?: ReactNode
  copyright: string
  links: readonly FooterLink[]
  groups?: readonly FooterLinkGroup[]
}

const linkListStyles = cva('flex min-w-0 flex-wrap gap-x-4', {
  variants: { layout: { inline: 'items-center', stacked: 'flex-col items-start' } },
})

const sectionPadding = 'px-5 @xl/footer:px-8'

function FooterLinkList({ links, layout }: { links: readonly FooterLink[]; layout: 'inline' | 'stacked' }) {
  return (
    <ul className={linkListStyles({ layout })}>
      {links.map(({ label, ...destination }) => (
        <li key={destination.to ?? destination.href} className="min-w-0">
          <HyperlinkButton {...destination} className="px-0 text-start" size="small">
            {label}
          </HyperlinkButton>
        </li>
      ))}
    </ul>
  )
}

export function Footer({ brand, description, copyright, links, groups, children, className, ...props }: FooterProps) {
  const hasDirectory = Boolean(groups?.length)

  return (
    <footer {...props} className={cn('@container/footer min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault', className)}>
      {children}
      {hasDirectory && (
        <div className={cn(sectionPadding, 'grid gap-6 py-6 @2xl/footer:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @2xl/footer:py-8')}>
          <div className="min-w-0 space-y-2">
            <div className="typography-subtitle wrap-anywhere">{brand}</div>
            {description && <p className="max-w-64 typography-body text-TextFillColorSecondary wrap-anywhere">{description}</p>}
          </div>
          <nav aria-label="Footer directory" className="grid min-w-0 grid-cols-2 gap-4 @lg/footer:grid-cols-3">
            {groups?.map(({ label, links: groupLinks }) => (
              <div key={label} className="min-w-0">
                <p className="mb-1 typography-body-strong wrap-anywhere">{label}</p>
                <FooterLinkList links={groupLinks} layout="stacked" />
              </div>
            ))}
          </nav>
        </div>
      )}
      <div className={cn(sectionPadding, 'flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-DividerStrokeColorDefault py-3 first:border-t-0')}>
        <div className="flex min-w-0 flex-wrap items-center gap-x-3 gap-y-1">
          {!hasDirectory && <div className="typography-body-strong wrap-anywhere">{brand}</div>}
          <p className="typography-caption text-TextFillColorSecondary wrap-anywhere">{copyright}</p>
        </div>
        <nav aria-label="Footer links" className="min-w-0">
          <FooterLinkList links={links} layout="inline" />
        </nav>
      </div>
    </footer>
  )
}

type FooterSignupProps = {
  title: string
  description: string
  onSubscribe: (email: string) => void
  confirmation?: string
}

export function FooterSignup({ title, description, onSubscribe, confirmation }: FooterSignupProps) {
  const titleId = useId()
  const emailId = useId()
  const reduceMotion = useReducedMotion()

  return (
    <section aria-labelledby={titleId} className={cn(sectionPadding, 'grid items-center gap-4 rounded-t-[inherit] bg-SolidBackgroundFillColorBase py-6 @2xl/footer:grid-cols-2 @2xl/footer:gap-8')}>
      <div className="min-w-0 space-y-1">
        <h3 id={titleId} className="typography-subtitle wrap-anywhere">{title}</h3>
        <p className="max-w-88 typography-body text-TextFillColorSecondary wrap-anywhere">{description}</p>
      </div>
      <form className="min-w-0" aria-labelledby={titleId} onSubmit={(event) => {
        event.preventDefault()
        const email = new FormData(event.currentTarget).get('email')
        if (typeof email === 'string') onSubscribe(email)
      }}>
        <label htmlFor={emailId} className="typography-body-strong">Email address</label>
        <div className="mt-1 flex flex-wrap items-start gap-2">
          <TextBox id={emailId} name="email" type="email" autoComplete="email" placeholder="you@example.com" required className="min-w-[min(100%,11rem)] flex-1" />
          <Button type="submit" variant="accent">Subscribe</Button>
        </div>
        <div role="status" className="mt-2 min-h-4 typography-caption">
          {confirmation && (
            <motion.p
              key={confirmation}
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.083, ease: 'linear' }}
              className="flex items-start gap-1 wrap-anywhere"
            >
              <CheckIcon className="size-4 shrink-0 text-SystemFillColorSuccess" aria-hidden="true" />
              <span>{confirmation}</span>
            </motion.p>
          )}
        </div>
      </form>
    </section>
  )
}
