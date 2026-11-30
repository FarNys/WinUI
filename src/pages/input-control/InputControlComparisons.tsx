import type { ReactNode } from "react";
import type { InputControlStyleProps } from "@/components/primitives/inputControlStyles";

const panel =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";

const states = [
  { label: "Rest" },
  { label: "Hover", preview: "hover" },
  { label: "Pressed", preview: "pressed" },
  { label: "Focus", preview: "focus" },
  { label: "Disabled", disabled: true },
] as const satisfies ReadonlyArray<{
  label: string;
  preview?: InputControlStyleProps["data-preview-state"];
  disabled?: boolean;
}>;

const sizes = [
  { size: "xsmall", label: "Extra small", height: 24 },
  { size: "small", label: "Small", height: 28 },
  { size: "medium", label: "Medium", height: 32 },
  { size: "large", label: "Large", height: 40 },
] as const satisfies ReadonlyArray<{
  size: NonNullable<InputControlStyleProps["size"]>;
  label: string;
  height: number;
}>;

export type InputComparisonVariant<Value> = { label: string; value: Value };

type PreviewProps = InputControlStyleProps & {
  "aria-label": string;
  disabled?: boolean;
};

type InputControlComparisonsProps<Value> = {
  variants: readonly InputComparisonVariant<Value>[];
  defaultValue: Value;
  renderControl: (props: PreviewProps, value: Value) => ReactNode;
};

export function InputControlComparisons<Value>({
  variants,
  defaultValue,
  renderControl,
}: InputControlComparisonsProps<Value>) {
  return (
    <>
      <section aria-labelledby="input-states-title">
        <h2 id="input-states-title" className="mb-3 typography-subtitle">
          States
        </h2>
        <ul className={`${panel} grid grid-cols-2 gap-2 p-3 lg:grid-cols-5`}>
          {states.map((state) => (
            <li
              key={state.label}
              className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3"
            >
              <p className="typography-caption text-TextFillColorSecondary">
                {state.label}
              </p>
              {variants.map(({ label, value }) => (
                <div
                  key={label}
                  className="flex min-w-0 flex-wrap items-center gap-x-2"
                >
                  <div className="min-w-0 max-w-full" inert>
                    {renderControl(
                      {
                        "aria-label": `${state.label} ${label}`,
                        "data-preview-state":
                          "preview" in state ? state.preview : undefined,
                        disabled:
                          "disabled" in state ? state.disabled : undefined,
                      },
                      value,
                    )}
                  </div>
                  {variants.length > 1 && (
                    <span className="typography-body wrap-anywhere text-TextFillColorSecondary">
                      {label}
                    </span>
                  )}
                </div>
              ))}
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="input-sizes-title">
        <h2 id="input-sizes-title" className="mb-3 typography-subtitle">
          Sizes
        </h2>
        <ul className={`${panel} grid grid-cols-2 gap-2 p-3 lg:grid-cols-4`}>
          {sizes.map(({ size, label, height }) => (
            <li
              key={size}
              className="min-w-0 space-y-2 rounded-sm bg-SolidBackgroundFillColorBase p-3"
            >
              <p className="typography-caption text-TextFillColorSecondary">
                {label} · {height} px
              </p>
              {renderControl(
                { "aria-label": `${label} size`, size },
                defaultValue,
              )}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
