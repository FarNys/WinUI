import { CheckIcon } from "../../components/icons/CheckIcon";
import { ListView } from "../../components/winui/blocks/ListView";
import {
  listViewExample,
  listViewItems,
  listViewSizes,
  listViewSources,
  listViewStates,
} from "./listViewPageData";

const linkStyle =
  "rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary";
const panelStyle =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";

export function ListViewPage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-[40px]/[52px] font-semibold">ListView</h1>
        <p className="mt-2 max-w-2xl text-lg/6 text-TextFillColorSecondary">
          Let users choose an item from a vertical list. Each row can show an
          icon, a description, and end-aligned metadata.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm">
          {listViewSources.map(({ label, href }) => (
            <a key={href} className={linkStyle} href={href}>
              {label}
            </a>
          ))}
        </div>
      </header>

      <section aria-labelledby="list-view-example">
        <h2 id="list-view-example" className="text-xl font-semibold">
          Single selection
        </h2>
        <p className="mt-1 mb-4 text-sm text-TextFillColorSecondary">
          Click a row or use the arrow keys to change the selection.
        </p>
        <div className={`${panelStyle} p-3 sm:p-4`}>
          <ListView.Root
            aria-label="Documents"
            defaultValue="brief"
            className="max-w-lg"
          >
            {listViewItems.map((item) => (
              <ListView.Item
                key={item.value}
                value={item.value}
                description={item.description}
                endContent={"modified" in item ? item.modified : undefined}
                disabled={"disabled" in item && item.disabled}
                size="large"
              >
                {item.title}
              </ListView.Item>
            ))}
          </ListView.Root>
        </div>
      </section>

      <section aria-labelledby="list-view-states">
        <h2 id="list-view-states" className="mb-4 text-xl font-semibold">
          States
        </h2>
        <ul
          className={`${panelStyle} grid gap-2 p-3 sm:grid-cols-2 sm:p-4 xl:grid-cols-3`}
        >
          {listViewStates.map(({ label, preview, selected, disabled }) => (
            <li
              key={label}
              className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3"
            >
              <p className="text-xs text-TextFillColorSecondary">{label}</p>
              <div inert>
                <ListView.Root defaultValue={selected ? "document" : null}>
                  <ListView.Item
                    value="document"
                    size="large"
                    disabled={disabled}
                    data-preview-state={preview}
                  >
                    Project brief
                  </ListView.Item>
                </ListView.Root>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="list-view-sizes">
        <h2 id="list-view-sizes" className="mb-4 text-xl font-semibold">
          Sizes
        </h2>
        <div className={`${panelStyle} p-3 sm:p-4`}>
          <ListView.Root aria-label="Row sizes" className="max-w-lg">
            {listViewSizes.map(({ value, label, height }) => (
              <ListView.Item
                key={value}
                value={value}
                size={value}
                startIcon={<CheckIcon />}
                endContent={`${height} px`}
              >
                {label}
              </ListView.Item>
            ))}
          </ListView.Root>
        </div>
      </section>

      <details className={`${panelStyle} text-sm`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5">
          <code>{listViewExample}</code>
        </pre>
      </details>
    </div>
  );
}
