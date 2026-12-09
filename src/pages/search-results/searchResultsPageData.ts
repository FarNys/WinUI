import { FolderIcon } from '@/components/icons/FolderIcon'
import { GridIcon } from '@/components/icons/GridIcon'
import { StarIcon } from '@/components/icons/StarIcon'
import type { SearchResultGroup } from '@/components/patterns/SearchResults'

export const gallerySearchIndex: readonly SearchResultGroup[] = [
  {
    label: 'Primitives',
    icon: GridIcon,
    items: [
      {
        title: 'HyperlinkButton',
        description: 'Navigate to another page or resource.',
        to: '/components/hyperlink-button',
        keywords: ['navigation', 'link'],
      },
      {
        title: 'TextBox',
        description: 'Capture single-line text input.',
        to: '/components/text-box',
        keywords: ['input', 'field'],
      },
      {
        title: 'Checkbox',
        description: 'Toggle an option in a group or form.',
        to: '/components/checkbox',
        keywords: ['input', 'selection'],
      },
    ],
  },
  {
    label: 'Blocks',
    icon: FolderIcon,
    items: [
      {
        title: 'NavigationView',
        description: 'Switch between the main destinations in an app.',
        to: '/blocks/navigation-view',
        keywords: ['navigation', 'menu'],
      },
      {
        title: 'Breadcrumb',
        description: 'Show the path to the current page.',
        to: '/blocks/breadcrumb',
        keywords: ['navigation', 'hierarchy'],
      },
      {
        title: 'Tab',
        description: 'Switch between related views.',
        to: '/blocks/tab',
        keywords: ['navigation'],
      },
      {
        title: 'AutoComplete',
        description: 'Suggest options as someone types.',
        to: '/blocks/auto-complete',
        keywords: ['input', 'search'],
      },
    ],
  },
  {
    label: 'Patterns',
    icon: StarIcon,
    items: [
      {
        title: 'Sidebar',
        description: 'Group navigation links beside the main content.',
        to: '/patterns/sidebar',
        keywords: ['navigation', 'layout'],
      },
      {
        title: 'PromptInput',
        description: 'Compose a prompt with optional attachments.',
        to: '/patterns/prompt-input',
        keywords: ['input', 'message'],
      },
      {
        title: 'Chat Layout',
        description: 'Read a conversation and compose a reply.',
        to: '/patterns/chat-layout',
        keywords: ['input', 'message'],
      },
    ],
  },
]

export const searchResultsSamples = [
  { title: 'Grouped results', label: 'Search all gallery content', initialQuery: 'navigation', layout: 'columns' },
  { title: 'Filter by content type', label: 'Search by content type', initialQuery: 'input', initialType: 'Patterns' },
  { title: 'Recover from a typo', label: 'Search with spelling correction', initialQuery: 'navigaton' },
] as const

export const searchResultsSources = [
  { label: 'WinUI · Search guidance', href: 'https://learn.microsoft.com/en-us/windows/apps/develop/ui/controls/auto-suggest-box' },
  { label: 'WinUI Gallery · Search sample', href: 'https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/AutoSuggestBox/AutoSuggestBoxPage.xaml' },
]

export const searchResultsExample = `import { SearchResults } from '@/components/patterns/SearchResults'
import { gallerySearchIndex, searchResultsSamples } from '@/pages/search-results/searchResultsPageData'

export function SearchResultsExamples() {
  return searchResultsSamples.map(({ title, ...sample }) => (
    <section key={title}>
      <h2>{title}</h2>
      <SearchResults {...sample} groups={gallerySearchIndex} />
    </section>
  ))
}`
