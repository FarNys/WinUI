import { GalleryHeader } from '@/pages/GalleryHeader'
import { GalleryExample } from "@/pages/CodeExample";
import { CheckIcon } from "@/components/icons/CheckIcon";
import { ListView } from "@/components/blocks/ListView";
import {
  listViewExample,
  listViewItems,
  listViewSizes,
  listViewSources,
  listViewStates,
} from "./listViewPageData";

const panelStyle =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";

export function ListViewPage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="ListView"
        description="Let users choose an item from a vertical list. Each row can show an icon, a description, and end-aligned metadata."
        sources={listViewSources}
      />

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

      <GalleryExample>{listViewExample}</GalleryExample>
    </div>
  );
}
