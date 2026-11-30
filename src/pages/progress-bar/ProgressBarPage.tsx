import { useState } from "react";
import { ProgressBar } from "@/components/primitives/ProgressBar";
import { Slider } from "@/components/primitives/Slider";
import { ButtonGalleryLayout } from "@/pages/button/ButtonGalleryLayout";
import {
  progressBarExample,
  progressBarSource,
  progressBarStates,
} from "./progressBarPageData";

export function ProgressBarPage() {
  const [value, setValue] = useState(60);

  return (
    <ButtonGalleryLayout
      title="ProgressBar"
      description="Show how much of a task is complete, or indicate that work is underway when its duration is unknown."
      source={progressBarSource}
      example={progressBarExample}
    >
      <section>
        <h2 id="progress-bar-states" className="mb-4 typography-subtitle">
          Progress states
        </h2>
        <div className="space-y-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <table
            aria-labelledby="progress-bar-states"
            className="w-full table-fixed typography-body"
          >
            <thead className="typography-caption text-TextFillColorSecondary">
              <tr>
                <th scope="col" className="w-1/4 pb-3 text-start font-normal">
                  State
                </th>
                <th
                  scope="col"
                  className="px-2 pb-3 text-start font-normal wrap-anywhere sm:px-4"
                >
                  Determinate
                </th>
                <th
                  scope="col"
                  className="ps-2 pb-3 text-start font-normal wrap-anywhere sm:ps-4"
                >
                  Indeterminate
                </th>
              </tr>
            </thead>
            <tbody>
              {progressBarStates.map(({ state, label }) => (
                <tr
                  key={state}
                  className="border-t border-DividerStrokeColorDefault"
                >
                  <th scope="row" className="py-3 text-start font-normal">
                    {label}
                  </th>
                  <td className="px-2 sm:px-4">
                    <ProgressBar
                      aria-label={`Determinate ${label.toLowerCase()} progress`}
                      value={value}
                      state={state}
                    />
                  </td>
                  <td className="ps-2 sm:ps-4">
                    <ProgressBar
                      aria-label={`Indeterminate ${label.toLowerCase()} progress`}
                      state={state}
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <Slider
            label={`Progress amount (${value}%)`}
            value={value}
            onValueChange={setValue}
          />
        </div>
      </section>
    </ButtonGalleryLayout>
  );
}
