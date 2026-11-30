import { useState } from 'react'
import { Route, Routes } from 'react-router'
import { NavigationView } from '@/components/blocks/NavigationView'
import { ScrollView } from '@/components/primitives/ScrollView'
import { ToggleSwitch } from '@/components/primitives/ToggleSwitch'
import { CodeExample } from '@/pages/CodeExample'
import { navigationViewExample, navigationViewGroups, navigationViewSources } from './navigationViewPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const sourceLink = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'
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
      <header>
        <h1 className="typography-title-large">NavigationView</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Group related destinations in a sidebar and highlight the current page.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {navigationViewSources.map(({ label, href }) => <a key={href} className={sourceLink} href={href}>{label}</a>)}
        </div>
      </header>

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

      <details className={`${surface} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">React example</summary>
        <CodeExample className="mx-4 mb-4">{navigationViewExample}</CodeExample>
      </details>
    </div>
  )
}
