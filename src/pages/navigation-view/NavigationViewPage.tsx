import { GalleryHeader } from '@/pages/GalleryHeader'
import { useState } from 'react'
import { Route, Routes } from 'react-router'
import { NavigationView } from '@/components/blocks/NavigationView'
import { ScrollView } from '@/components/primitives/ScrollView'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { GalleryExample } from '@/pages/CodeExample'
import { navigationViewExample, navigationViewGroups, navigationViewSources } from './navigationViewPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const demoPath = '/components/navigation-view'

function Destination({ label, description }: { label: string; description: string }) {
  return (
    <>
      <h3 className="typography-title">{label}</h3>
      <p className="mt-2 typography-body text-TextFillColorSecondary">{description}</p>
    </>
  )
}

export function NavigationViewPage() {
  const [narrowPreview, setNarrowPreview] = useState(false)

  return (
    <div className="space-y-10">
      <GalleryHeader
        title="NavigationView"
        description="Group related destinations in a sidebar and highlight the current page."
        sources={navigationViewSources}
      />

      <section aria-labelledby="navigation-view-example" className="@container">
        <h2 id="navigation-view-example" className="typography-subtitle">Workspace navigation</h2>
        <p className="mt-1 mb-4 max-w-2xl typography-body text-TextFillColorSecondary">
          The pane stays open from 768 px of available width. In narrower layouts, the menu button opens the pane and selecting a link closes it.
        </p>
        <div className="mb-4 hidden @min-[770px]:block">
          <ToggleSwitch checked={narrowPreview} onCheckedChange={setNarrowPreview} onLabel={null} offLabel={null}>
            Preview narrow layout
          </ToggleSwitch>
        </div>
        <NavigationView.Root
          label="Workspace"
          header={<span className="typography-subtitle">Workspace</span>}
          className={`${surface} h-84 bg-SolidBackgroundFillColorBase${narrowPreview ? ' max-w-[360px]' : ''}`}
          navigation={navigationViewGroups.map(({ label, items }) => (
            <NavigationView.Group key={label} label={label}>
              {items.map(({ slug, label: itemLabel }) => (
                <NavigationView.Item key={slug} to={slug ? `${demoPath}/${slug}` : demoPath} end>{itemLabel}</NavigationView.Item>
              ))}
            </NavigationView.Group>
          ))}
        >
          <ScrollView orientation="vertical" className="flex-1 rounded-e-lg bg-SolidBackgroundFillColorTertiary" contentClassName="p-5 sm:p-8">
            <Routes>
              {navigationViewGroups.flatMap(({ items }) => items.map(({ slug, label, description }) => (
                <Route key={slug} path={slug || '/'} element={<Destination label={label} description={description} />} />
              )))}
              <Route path="*" element={<Destination label="Page not found" description="Select a destination from the workspace navigation." />} />
            </Routes>
          </ScrollView>
        </NavigationView.Root>
      </section>

      <GalleryExample>{navigationViewExample}</GalleryExample>
    </div>
  )
}
