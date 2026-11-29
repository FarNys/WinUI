import { useState } from 'react'
import { CheckIcon } from '../../components/icons/CheckIcon'
import { Tab } from '../../components/winui/blocks/Tab'
import {
  tabExample,
  tabLayouts,
  tabSizes,
  tabSources,
  tabStates,
  tabViews,
} from './tabPageData'

const linkStyle = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'
const cardStyle = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'

export function TabPage() {
  const [animatePanels, setAnimatePanels] = useState(true)

  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">Tab</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Switch between related views using a horizontal tab bar or a vertical list.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {tabSources.map(({ label, href }) => (
            <a key={href} className={linkStyle} href={href}>{label}</a>
          ))}
        </div>
      </header>

      <div className="space-y-4">
        <label className="flex w-fit items-center gap-2 typography-body">
          <input
            type="checkbox"
            checked={animatePanels}
            onChange={(event) => setAnimatePanels(event.currentTarget.checked)}
            className="size-4 accent-AccentFillColorDefault focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter"
          />
          Animate panels
        </label>
        <div className="grid gap-6 xl:grid-cols-2">
          {tabLayouts.map(({ orientation, title, description }) => (
            <section key={orientation} aria-labelledby={`tab-${orientation}`} className="min-w-0">
              <h2 id={`tab-${orientation}`} className="typography-subtitle">{title}</h2>
              <p className="mt-1 mb-4 typography-body text-TextFillColorSecondary">{description}</p>
              <div className={`${cardStyle} p-3 sm:p-4`}>
                <Tab.Root orientation={orientation} defaultValue="recent" animatePanels={animatePanels}>
                  <Tab.List aria-label={`${title} file views`}>
                    {tabViews.map(({ value, title, disabled }) => (
                      <Tab.Item
                        key={value}
                        value={value}
                        disabled={disabled}
                        className={orientation === 'horizontal' ? 'max-sm:px-2' : undefined}
                        startIcon={orientation === 'vertical' && value === 'favorites' ? <CheckIcon /> : undefined}
                      >
                        {title}
                      </Tab.Item>
                    ))}
                  </Tab.List>
                  <Tab.Panels>
                    {tabViews.map(({ value, title, description }) => (
                      <Tab.Panel key={value} value={value} className="min-h-24 rounded-sm bg-SolidBackgroundFillColorBase p-3">
                        <h3 className="typography-body-strong">{title}</h3>
                        <p className="mt-1 typography-body text-TextFillColorSecondary">{description}</p>
                      </Tab.Panel>
                    ))}
                  </Tab.Panels>
                </Tab.Root>
              </div>
            </section>
          ))}
        </div>
      </div>

      <section aria-labelledby="tab-states">
        <h2 id="tab-states" className="mb-4 typography-subtitle">States</h2>
        <ul className={`${cardStyle} grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-3`}>
          {tabStates.map(({ label, preview, selected, disabled }) => (
            <li key={label} className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3">
              <p className="typography-caption text-TextFillColorSecondary">{label}</p>
              <div inert>
                <Tab.Root value={selected ? 'recent' : null}>
                  <Tab.List>
                    <Tab.Item value="recent" disabled={disabled} data-preview-state={preview}>Recent</Tab.Item>
                  </Tab.List>
                </Tab.Root>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="tab-sizes">
        <h2 id="tab-sizes" className="mb-4 typography-subtitle">Sizes</h2>
        <div className={`${cardStyle} p-3 sm:p-4`}>
          <ul className="flex flex-wrap items-center gap-1">
            {tabSizes.map(({ size, label }) => (
              <li key={size}>
                <span className="sr-only">{label}</span>
                <div inert>
                  <Tab.Root value={size === 'medium' ? size : null}>
                    <Tab.List>
                      <Tab.Item size={size} value={size}>{label}</Tab.Item>
                    </Tab.List>
                  </Tab.Root>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <details className={`${cardStyle} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 typography-body-strong focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5">
          <code>{tabExample}</code>
        </pre>
      </details>
    </div>
  )
}
