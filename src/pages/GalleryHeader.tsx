import type { ReactNode } from 'react'
import { HyperlinkButton } from '@/components/primitives/HyperlinkButton'

export function GalleryHeader({ title, description, sources }: {
  title: ReactNode
  description: ReactNode
  sources?: readonly { label: string; href: string }[]
}) {
  return (
    <header>
      <h1 className="typography-title-large wrap-anywhere">{title}</h1>
      <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">{description}</p>
      {sources && sources.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
          {sources.map(({ label, href }) => (
            <HyperlinkButton key={href} href={href} size="small" className="px-0">{label}</HyperlinkButton>
          ))}
        </div>
      )}
    </header>
  )
}
