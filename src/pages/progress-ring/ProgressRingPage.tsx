import { useState } from "react";
import { LoadingButton } from "@/components/primitives/LoadingButton";
import { ProgressRing } from "@/components/primitives/ProgressRing";
import { Slider } from "@/components/primitives/Slider";
import { ToggleSwitch } from "@/components/primitives/ToggleSwitch";
import {
  ButtonGalleryLayout,
  ButtonGallerySamples,
} from "@/pages/button/ButtonGalleryLayout";
import {
  progressRingExample,
  progressRingSizes,
  progressRingSource,
} from "./progressRingPageData";

export function ProgressRingPage() {
  const [value, setValue] = useState(60);
  const [active, setActive] = useState(true);

  return (
    <ButtonGalleryLayout
      title="ProgressRing"
      description="Use a circular indicator to show task progress or to signal that an operation is still running."
      source={progressRingSource}
      example={progressRingExample}
    >
      <section>
        <h2 className="mb-4 typography-subtitle">Progress modes</h2>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="grid content-start justify-items-start gap-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
            <h3 className="typography-body-strong">Determinate</h3>
            <ProgressRing aria-label="Determinate progress" value={value} />
            <Slider
              label={`Progress amount (${value}%)`}
              value={value}
              onValueChange={setValue}
            />
          </div>
          <div className="grid content-start justify-items-start gap-4 rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
            <h3 className="typography-body-strong">Indeterminate</h3>
            <ProgressRing aria-label="Indeterminate progress" active={active} />
            <ToggleSwitch
              checked={active}
              onCheckedChange={setActive}
              onLabel={null}
              offLabel={null}
            >
              Active
            </ToggleSwitch>
          </div>
        </div>
      </section>

      <ButtonGallerySamples
        title="Sizes"
        samples={progressRingSizes}
        renderSample={({ label, size }) => (
          <ProgressRing
            aria-label={`${label} progress`}
            size={size}
            value={60}
          />
        )}
      />

      <section>
        <h2 className="mb-4 typography-subtitle">Loading button</h2>
        <div className="rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault p-4">
          <LoadingButton size="xsmall" isLoading progress={60}>Saving…</LoadingButton>
        </div>
      </section>
    </ButtonGalleryLayout>
  );
}
