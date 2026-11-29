import { Accordion } from '../../components/winui/blocks/Accordion'
import { accordionExample, accordionSections, accordionSizes, accordionSources, accordionStates } from './accordionPageData'

const surface = 'rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault'
const sourceLink = 'rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary'

export function AccordionPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">Accordion</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Group related content into panels that users can reveal from their headings.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {accordionSources.map(({ label, href }) => <a key={href} className={sourceLink} href={href}>{label}</a>)}
        </div>
      </header>

      <section aria-labelledby="accordion-modes">
        <h2 id="accordion-modes" className="mb-4 typography-subtitle">Expansion modes</h2>
        <div className="grid items-start gap-4 lg:grid-cols-2">
          {[false, true].map((multiple) => (
            <div key={String(multiple)} className={`${surface} min-w-0 p-3 sm:p-4`}>
              <h3 className="mb-3 typography-body-strong">{multiple ? 'Multiple panels' : 'One panel at a time'}</h3>
              <Accordion.Root defaultValue={multiple ? ['display', 'sound'] : ['display']} multiple={multiple}>
                {accordionSections.map(({ value, title, content }) => (
                  <Accordion.Item key={value} value={value}>
                    <Accordion.Header render={<h4 />}><Accordion.Trigger>{title}</Accordion.Trigger></Accordion.Header>
                    <Accordion.Panel>{content}</Accordion.Panel>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="accordion-direction">
        <h2 id="accordion-direction" className="mb-4 typography-subtitle">Upward expansion</h2>
        <div className={`${surface} p-3 sm:p-4`}>
          <Accordion.Root className="max-w-lg">
            <Accordion.Item value="summary" expandDirection="up">
              <Accordion.Header><Accordion.Trigger>Connection summary</Accordion.Trigger></Accordion.Header>
              <Accordion.Panel>Your device is connected to Wi-Fi.</Accordion.Panel>
            </Accordion.Item>
          </Accordion.Root>
        </div>
      </section>

      <section aria-labelledby="accordion-states">
        <h2 id="accordion-states" className="mb-4 typography-subtitle">States</h2>
        <ul className={`${surface} grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-3`}>
          {accordionStates.map(({ label, preview, open, disabled }) => (
            <li key={label} className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3">
              <p className="typography-caption text-TextFillColorSecondary">{label}</p>
              <div inert>
                <Accordion.Root defaultValue={open ? ['details'] : []}>
                  <Accordion.Item value="details" disabled={disabled}>
                    <Accordion.Header><Accordion.Trigger data-preview-state={preview}>Details</Accordion.Trigger></Accordion.Header>
                    <Accordion.Panel>Additional information.</Accordion.Panel>
                  </Accordion.Item>
                </Accordion.Root>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="accordion-sizes">
        <h2 id="accordion-sizes" className="mb-4 typography-subtitle">Sizes</h2>
        <ul className={`${surface} grid gap-3 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-4`}>
          {accordionSizes.map(({ value, label, height }) => (
            <li key={value} className="min-w-0 space-y-2">
              <p className="typography-caption text-TextFillColorSecondary">{height} px</p>
              <Accordion.Root size={value}>
                <Accordion.Item value="size">
                  <Accordion.Header><Accordion.Trigger>{label}</Accordion.Trigger></Accordion.Header>
                  <Accordion.Panel>Size example</Accordion.Panel>
                </Accordion.Item>
              </Accordion.Root>
            </li>
          ))}
        </ul>
      </section>

      <details className={`${surface} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">React example</summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5"><code>{accordionExample}</code></pre>
      </details>
    </div>
  )
}
