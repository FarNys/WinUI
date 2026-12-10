import type { CitationSource } from '@/components/patterns/SourcesAndCitations'

export const citationReferences = [
  { label: 'WinUI Gallery Flyout sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Flyout/FlyoutPage.xaml' },
] as const

export const citationSources = [
  {
    id: 'fact-checking',
    title: 'Microsoft Learn · Generative AI UX guidance',
    section: 'Encourage fact-checking using citations and direct quotes',
    excerpt: 'By integrating direct quotes from the source and directing the user to the specific location of that information, your copilot can support more thorough fact-checking.',
    href: 'https://learn.microsoft.com/en-us/microsoft-cloud/dev/copilot/isv/ux-guidance#4-encourage-fact-checking-using-citations-and-direct-quotes',
  },
  {
    id: 'correction',
    title: 'Microsoft HAX Toolkit',
    section: 'Support efficient correction',
    excerpt: 'Make it easy to edit, refine, or recover when the AI system is wrong.',
    href: 'https://www.microsoft.com/en-us/haxtoolkit/guideline/support-efficient-correction/',
  },
] as const satisfies readonly CitationSource[]

export const citationClaims = [
  { text: 'Place citations next to individual claims so readers can see which passage supports each claim.', sourceId: 'fact-checking' },
  { text: 'Let users edit an AI-generated answer when they spot an error.', sourceId: 'correction' },
] as const satisfies readonly { text: string; sourceId: (typeof citationSources)[number]['id'] }[]

export const citationsExample = `import { SourcesAndCitations } from '@/components/patterns/SourcesAndCitations'

const sources = [{
  id: 'pilot',
  title: 'Workspace rollout brief',
  section: 'Rollout schedule',
  excerpt: 'The workspace pilot starts on March 4.',
}]

<SourcesAndCitations.Root sources={sources}>
  <p>
    The pilot begins on March 4.
    <SourcesAndCitations.Citation sourceId="pilot" />
  </p>
  <SourcesAndCitations.List />
</SourcesAndCitations.Root>`
