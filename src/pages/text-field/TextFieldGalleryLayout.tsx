import type { ReactNode } from "react";
import type { TextFieldStyleProps } from "@/components/primitives/textFieldStyles";

const panel =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";
const link =
  "rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary";

type TextFieldGalleryLayoutProps = {
  name: ReactNode;
  description: string;
  sampleTitle: string;
  source: string;
  example: string;
  sample: ReactNode;
  children?: ReactNode;
};

export function TextFieldGalleryLayout({
  name,
  description,
  sampleTitle,
  source,
  example,
  sample,
  children,
}: TextFieldGalleryLayoutProps) {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="text-[40px]/[52px] font-semibold">{name}</h1>
        <p className="mt-2 max-w-2xl text-lg/6 text-TextFillColorSecondary">
          {description}
        </p>
        <a href={source} className={`${link} mt-4 inline-block text-sm`}>
          WinUI Gallery
        </a>
      </header>

      <section aria-labelledby="field-example-title">
        <h2 id="field-example-title" className="mb-3 text-xl font-semibold">
          {sampleTitle}
        </h2>
        <div className={`${panel} space-y-3 p-4 sm:p-6`}>{sample}</div>
      </section>

      {children}

      <details className={`${panel} text-sm`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <div className="px-4 pb-4">
          <pre className="overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5">
            <code>{example}</code>
          </pre>
        </div>
      </details>
    </div>
  );
}

const states: ReadonlyArray<{
  label: string;
  preview?: TextFieldStyleProps["data-preview-state"];
  disabled?: boolean;
}> = [
  { label: "Rest" },
  { label: "Hover", preview: "hover" },
  { label: "Focus", preview: "focus" },
  { label: "Disabled", disabled: true },
];

const sizes = [
  { size: "xsmall", label: "Extra small", height: 24 },
  { size: "small", label: "Small", height: 28 },
  { size: "medium", label: "Medium", height: 32 },
  { size: "large", label: "Large", height: 40 },
] as const satisfies ReadonlyArray<{
  size: NonNullable<TextFieldStyleProps["size"]>;
  label: string;
  height: number;
}>;

type PreviewProps = TextFieldStyleProps & {
  "aria-label": string;
  disabled?: boolean;
  className: string;
};

export function TextFieldComparisons({
  renderField,
}: {
  renderField: (props: PreviewProps) => ReactNode;
}) {
  return (
    <>
      <section aria-labelledby="field-states-title">
        <h2 id="field-states-title" className="mb-3 text-xl font-semibold">
          States
        </h2>
        <ul className={`${panel} grid grid-cols-2 gap-2 p-3 lg:grid-cols-4`}>
          {states.map(({ label, preview, disabled }) => (
            <li
              key={label}
              className="min-w-0 space-y-3 rounded-sm bg-SolidBackgroundFillColorBase p-3"
            >
              <p className="text-xs text-TextFillColorSecondary">{label}</p>
              <div inert={Boolean(preview || disabled)}>
                {renderField({
                  "aria-label": `${label} example`,
                  "data-preview-state": preview,
                  disabled,
                  className: "w-full",
                })}
              </div>
            </li>
          ))}
        </ul>
      </section>
      <section aria-labelledby="field-sizes-title">
        <h2 id="field-sizes-title" className="mb-3 text-xl font-semibold">
          Sizes
        </h2>
        <ul className={`${panel} grid grid-cols-2 gap-2 p-3 lg:grid-cols-4`}>
          {sizes.map(({ size, label, height }) => (
            <li
              key={size}
              className="min-w-0 space-y-3 rounded-sm bg-SolidBackgroundFillColorBase p-3"
            >
              <p className="text-xs text-TextFillColorSecondary">
                {label} · {height} px
              </p>
              {renderField({
                "aria-label": `${label} size`,
                size,
                className: "w-full",
              })}
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
