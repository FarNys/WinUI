import { GalleryHeader } from '@/pages/GalleryHeader'
import { Link, matchPath, useLocation } from 'react-router'
import { Breadcrumb } from '@/components/blocks/Breadcrumb'
import { FolderIcon } from '@/components/icons/FolderIcon'
import { GalleryExample } from '@/pages/CodeExample'
import { breadcrumbDemoItems, breadcrumbExample, breadcrumbSizes, breadcrumbSources } from './breadcrumbPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const textLink = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

export function BreadcrumbPage() {
  const { pathname } = useLocation()
  const matchedIndex = breadcrumbDemoItems.findIndex(({ to }) => matchPath(to, pathname))
  const currentIndex = matchedIndex < 0 ? breadcrumbDemoItems.length - 1 : matchedIndex
  const currentItem = breadcrumbDemoItems[currentIndex]
  const nextItem = breadcrumbDemoItems.at(currentIndex + 1)

  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Breadcrumb"
        description="Show the path to the current page and let users jump to a parent destination."
        sources={breadcrumbSources}
      />

      <div className="grid grid-cols-1 items-start gap-4 md:grid-cols-2">
        {[false, true].map((withIcons) => {
          const label = withIcons ? 'With icons' : 'Text only'
          return (
            <section key={label} className={`${surface} min-w-0 p-4`}>
              <h2 className="mb-3 typography-subtitle">{label}</h2>
              <Breadcrumb.Root aria-label={`${label} breadcrumb`}>
                {breadcrumbDemoItems.slice(0, currentIndex).map(({ label: itemLabel, to }) => (
                  <Breadcrumb.Item key={to} to={to} icon={withIcons ? <FolderIcon /> : undefined}>{itemLabel}</Breadcrumb.Item>
                ))}
                <Breadcrumb.Current icon={withIcons ? <FolderIcon /> : undefined}>{currentItem.label}</Breadcrumb.Current>
              </Breadcrumb.Root>
            </section>
          )
        })}
        {nextItem && (
          <div className="typography-body md:col-span-2">
            <Link to={nextItem.to} className={textLink}>Open {nextItem.label}</Link>
          </div>
        )}
      </div>

      <section aria-labelledby="breadcrumb-sizes">
        <h2 id="breadcrumb-sizes" className="mb-4 typography-subtitle">Sizes</h2>
        <dl className={`${surface} divide-y divide-CardStrokeColorDefault`}>
          {breadcrumbSizes.map((size) => (
            <div key={size} className="grid min-w-0 gap-2 p-4 sm:grid-cols-[6rem_minmax(0,1fr)] sm:items-center">
              <dt className="typography-caption capitalize text-TextFillColorSecondary">{size}</dt>
              <dd inert>
                <Breadcrumb.Root size={size}>
                  <Breadcrumb.Item to={breadcrumbDemoItems[0].to}>Workspace</Breadcrumb.Item>
                  <Breadcrumb.Current>Projects</Breadcrumb.Current>
                </Breadcrumb.Root>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <GalleryExample>{breadcrumbExample}</GalleryExample>
    </div>
  )
}
