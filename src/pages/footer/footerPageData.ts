import type { FooterProps } from '@/components/patterns/Footer'

const winuiDocs = 'https://learn.microsoft.com/en-us/windows/apps/winui/'
const winuiGallery = 'https://github.com/microsoft/WinUI-Gallery'

export const footerSources = [
  { label: 'Windows app design guidelines', href: 'https://learn.microsoft.com/en-us/windows/apps/design/guidelines-overview' },
  { label: 'WinUI hyperlink sample', href: `${winuiGallery}/blob/main/WinUIGallery/Samples/HyperlinkButton/HyperlinkButtonPage.xaml` },
]

export const footerBrand = 'WinUI Gallery'
export const footerCopyright = '© 2026 WinUI Gallery'

export const newsletter = {
  title: 'Get Gallery updates',
  description: 'Get new components, design patterns, and release notes in your inbox.',
}

export const footerExamples = [
  {
    id: 'compact',
    title: 'Compact',
    description: 'Keep essential links at the bottom of a small site or app.',
    footer: {
      links: [
        { label: 'Patterns', to: '/patterns' },
        { label: 'Documentation', href: winuiDocs },
        { label: 'GitHub', href: winuiGallery },
      ],
    },
  },
  {
    id: 'sitemap',
    title: 'Sitemap',
    description: 'Group destinations so visitors can find their way across a larger site.',
    footer: {
      description: 'Explore Fluent controls and patterns for building web apps.',
      groups: [
        { label: 'Explore', links: [
          { label: 'Primitives', to: '/components' },
          { label: 'Blocks', to: '/blocks' },
          { label: 'Patterns', to: '/patterns' },
        ] },
        { label: 'Design', links: [
          { label: 'Typography', to: '/design/typography' },
          { label: 'Surfaces', to: '/components/surface' },
          { label: 'Layout guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/design/layout/' },
        ] },
        { label: 'Develop', links: [
          { label: 'Documentation', href: winuiDocs },
          { label: 'Source code', href: winuiGallery },
          { label: 'Report an issue', href: `${winuiGallery}/issues` },
        ] },
      ],
      links: [
        { label: 'Accessibility', href: 'https://learn.microsoft.com/en-us/windows/apps/design/accessibility/accessibility' },
        { label: 'License', href: `${winuiGallery}/blob/main/LICENSE` },
      ],
    },
  },
  {
    id: 'newsletter',
    title: 'Newsletter',
    description: 'Offer email sign-up with inline confirmation. Try it with a sample address.',
    footer: {
      links: [
        { label: 'Patterns', to: '/patterns' },
        { label: 'GitHub', href: winuiGallery },
      ],
    },
  },
] as const satisfies readonly {
  id: string
  title: string
  description: string
  footer: Pick<FooterProps, 'description' | 'links' | 'groups'>
}[]

export function footerExampleCode(example: (typeof footerExamples)[number]) {
  const { description, groups, links }: Pick<FooterProps, 'description' | 'links' | 'groups'> = example.footer
  const hasSignup = example.id === 'newsletter'
  const serialize = (value: unknown) => JSON.stringify(value, null, 2).replaceAll('\n', '\n      ')
  const signup = hasSignup ? `\n    >
      <FooterSignup
        title="${newsletter.title}"
        description="${newsletter.description}"
        onSubscribe={() => setConfirmation('Demo sign-up complete.')}
        confirmation={confirmation}
      />
    </Footer>` : '\n    />'

  return `${hasSignup ? "import { useState } from 'react'\n" : ''}import { Footer${hasSignup ? ', FooterSignup' : ''} } from '@/components/patterns/Footer'
import { GridIcon } from '@/components/icons/GridIcon'

export function Example() {
${hasSignup ? "  const [confirmation, setConfirmation] = useState('')\n\n" : ''}  return (
    <Footer
      brand={<span className="inline-flex items-center gap-2"><GridIcon className="shrink-0" />${footerBrand}</span>}
      copyright="${footerCopyright}"
      links={${serialize(links)}}${description ? `\n      description="${description}"` : ''}${groups ? `\n      groups={${serialize(groups)}}` : ''}${signup}
  )
}`
}
