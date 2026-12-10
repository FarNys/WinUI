import { Link, useLocation } from 'react-router'
import { ThemeToggle } from '@/components/blocks/ThemeToggle'

const sections = [
  { id: 'components', to: '/components', label: 'Primitives' },
  { id: 'blocks', to: '/blocks', label: 'Blocks' },
  { id: 'patterns', to: '/patterns', label: 'Patterns' },
] as const

const focusStyle = 'focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter'
const sectionLink = [
  'relative flex min-h-control-large items-center rounded-sm px-3 typography-body-strong text-TextFillColorSecondary',
  'hover:bg-SubtleFillColorSecondary hover:text-TextFillColorPrimary active:bg-SubtleFillColorTertiary',
  'data-active:text-TextFillColorPrimary data-active:after:absolute data-active:after:inset-x-3 data-active:after:bottom-0.5',
  'data-active:after:h-0.5 data-active:after:rounded-full data-active:after:bg-AccentFillColorDefault forced-colors:data-active:after:bg-current',
  focusStyle,
].join(' ')

export function GalleryNavbar({ activeSection }: { activeSection: (typeof sections)[number]['id'] }) {
  const { pathname } = useLocation()

  return (
    <header className="shrink-0 border-b border-DividerStrokeColorDefault bg-SolidBackgroundFillColorBase">
      <div className="flex min-h-14 flex-wrap items-center gap-x-2 gap-y-1 px-4 py-2 sm:gap-x-8 sm:px-8">
        <Link to="/components" className={`flex min-h-control-large items-center rounded-sm typography-subtitle max-[30rem]:w-full ${focusStyle}`}>
          WinUI Gallery
        </Link>
        <nav aria-label="Gallery sections">
          <ul className="flex flex-wrap gap-1">
            {sections.map(({ id, to, label }) => {
              const isActive = id === activeSection
              return (
                <li key={id}>
                  <Link
                    to={to}
                    aria-current={isActive ? (pathname === to ? 'page' : 'location') : undefined}
                    data-active={isActive || undefined}
                    className={sectionLink}
                  >
                    {label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>
        <ThemeToggle className="ms-auto" />
      </div>
    </header>
  )
}
