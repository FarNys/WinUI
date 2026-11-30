import { useState } from "react";
import { ScrollView } from "@/components/primitives/ScrollView";
import { ToggleSwitch } from "@/components/primitives/ToggleSwitch";
import {
  checklist,
  scheduleColumns,
  scheduleRows,
  scrollViewExample,
  scrollViewSources,
  workspaceFolders,
} from "./scrollViewPageData";

const linkStyle =
  "rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary";
const panelStyle =
  "min-w-0 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";
const viewportStyle =
  "rounded-sm border border-ControlStrokeColorDefault bg-SolidBackgroundFillColorBase";
const cellStyle =
  "border-b border-DividerStrokeColorDefault px-4 py-3 text-start";

export function ScrollViewPage() {
  const [hideScrollbar, setHideScrollbar] = useState(false);

  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">ScrollView</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Scroll through content that extends beyond a viewport.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {scrollViewSources.map(({ label, href }) => (
            <a key={href} className={linkStyle} href={href}>
              {label}
            </a>
          ))}
        </div>
      </header>

      <section aria-labelledby="scroll-view-examples">
        <h2 id="scroll-view-examples" className="typography-subtitle">
          Scroll directions
        </h2>
        <p className="mt-1 mb-4 typography-body text-TextFillColorSecondary">
          Hover over a viewport to reveal its scrollbars. You can also swipe or
          use the arrow keys while the viewport has focus.
        </p>

        <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
          <div className={`${panelStyle} space-y-3 p-4`}>
            <h3 className="typography-body-strong">Vertical</h3>
            <ScrollView
              aria-label="Release checklist"
              scrollbarVisibility={hideScrollbar ? "hidden" : "auto"}
              className={`${viewportStyle} max-h-36`}
            >
              <ol className="list-decimal px-8 py-1 typography-body marker:text-TextFillColorSecondary">
                {checklist.map((item) => (
                  <li
                    className="border-b border-DividerStrokeColorDefault py-3 last:border-b-0"
                    key={item}
                  >
                    {item}
                  </li>
                ))}
              </ol>
            </ScrollView>
            <ToggleSwitch
              checked={hideScrollbar}
              onCheckedChange={setHideScrollbar}
              onLabel={null}
              offLabel={null}
            >
              Hide scrollbar
            </ToggleSwitch>
          </div>

          <div className={`${panelStyle} space-y-3 p-4`}>
            <h3 className="typography-body-strong">Horizontal</h3>
            <ScrollView
              aria-label="Workspace folders"
              orientation="horizontal"
              className={viewportStyle}
            >
              <ul className="flex gap-3 px-3 pt-3 pb-5">
                {workspaceFolders.map(({ title, description }) => (
                  <li
                    className="w-36 shrink-0 rounded-sm border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-3"
                    key={title}
                  >
                    <p className="typography-body-strong">{title}</p>
                    <p className="mt-1 typography-caption text-TextFillColorSecondary">
                      {description}
                    </p>
                  </li>
                ))}
              </ul>
            </ScrollView>
          </div>

          <div className={`${panelStyle} space-y-3 p-4`}>
            <h3 className="typography-body-strong">Both directions</h3>
            <ScrollView
              aria-label="Team schedule"
              orientation="both"
              className={`${viewportStyle} h-36`}
            >
              <div className="pe-3 pb-3">
                <table className="w-full min-w-[60rem] typography-body">
                  <thead className="bg-SolidBackgroundFillColorSecondary">
                    <tr>
                      <th className={cellStyle} scope="col">
                        Team
                      </th>
                      {scheduleColumns.map((day) => (
                        <th className={cellStyle} key={day} scope="col">
                          {day}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {scheduleRows.map(({ team, days }) => (
                      <tr key={team}>
                        <th className={cellStyle} scope="row">
                          {team}
                        </th>
                        {days.map((task, index) => (
                          <td
                            className={cellStyle}
                            key={scheduleColumns[index]}
                          >
                            {task}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </ScrollView>
          </div>
        </div>
      </section>

      <details className={`${panelStyle} typography-body`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <p className="mx-4 mb-3 text-TextFillColorSecondary">
          Set a height or max height to allow vertical scrolling.
        </p>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 typography-caption">
          <code>{scrollViewExample}</code>
        </pre>
      </details>
    </div>
  );
}
