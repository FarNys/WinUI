import { useState } from 'react'
import { GridIcon } from '@/components/icons/GridIcon'
import { Footer, FooterSignup } from '@/components/patterns/Footer'
import { GalleryExample } from '@/pages/CodeExample'
import { GalleryHeader } from '@/pages/GalleryHeader'
import { footerBrand, footerCopyright, footerExampleCode, footerExamples, footerSources, newsletter } from './footerPageData'

function NewsletterPreview() {
  const [confirmation, setConfirmation] = useState('')

  return (
    <FooterSignup
      {...newsletter}
      onSubscribe={() => setConfirmation('Demo sign-up complete.')}
      confirmation={confirmation}
    />
  )
}

export function FooterPage() {
  return (
    <div className="space-y-8">
      <GalleryHeader
        title="Footer"
        description="Give visitors a place to find essential links, browse the site, or sign up for updates."
        sources={footerSources}
      />
      {footerExamples.map((example) => (
        <section key={example.id} aria-labelledby={`${example.id}-footer-title`} className="min-w-0 space-y-3">
          <div>
            <h2 id={`${example.id}-footer-title`} className="typography-subtitle">{example.title}</h2>
            <p className="mt-1 typography-body text-TextFillColorSecondary">{example.description}</p>
          </div>
          <Footer
            {...example.footer}
            brand={<span className="inline-flex items-center gap-2"><GridIcon className="shrink-0" />{footerBrand}</span>}
            copyright={footerCopyright}
          >
            {example.id === 'newsletter' && <NewsletterPreview />}
          </Footer>
          <GalleryExample summary={`${example.title} React example`}>
            {footerExampleCode(example)}
          </GalleryExample>
        </section>
      ))}
    </div>
  )
}
