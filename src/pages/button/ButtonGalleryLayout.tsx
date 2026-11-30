import type { ReactNode } from "react";
import { HyperlinkButton } from "@/components/primitives/HyperlinkButton";

type ButtonGalleryLayoutProps = {
  title: string;
  description: string;
  source: string;
  sourceLabel?: string;
  example: string;
  children: ReactNode;
};

const panelStyle =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";

export function ButtonGalleryLayout({
  title,
  description,
  source,
  sourceLabel = "WinUI Gallery",
  example,
  children,
}: ButtonGalleryLayoutProps) {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large wrap-anywhere">{title}</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          {description}
        </p>
        <HyperlinkButton href={source} className="mt-3">
          {sourceLabel}
        </HyperlinkButton>
      </header>

      {children}

      <details className={`${panelStyle} text-sm`}>
        <summary className="cursor-pointer rounded-lg px-4 py-3 font-semibold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-FocusStrokeColorOuter">
          React example
        </summary>
        <pre className="mx-4 mb-4 overflow-x-auto rounded-sm bg-SolidBackgroundFillColorBase p-3 text-xs/5">
          <code>{example}</code>
        </pre>
      </details>
    </div>
  );
}

export function ButtonGallerySamples<Sample extends { label: string }>({
  title,
  samples,
  renderSample,
}: {
  title: string;
  samples: readonly Sample[];
  renderSample: (sample: Sample) => ReactNode;
}) {
  return (
    <section>
      <h2 className="mb-4 typography-subtitle">{title}</h2>
      <ul
        className={`${panelStyle} grid grid-cols-2 gap-2 p-3 sm:grid-cols-[repeat(auto-fit,minmax(8rem,1fr))] sm:p-4`}
      >
        {samples.map((sample) => (
          <li
            key={sample.label}
            className="grid min-w-0 justify-items-center gap-3 rounded-sm bg-SolidBackgroundFillColorBase px-2 py-3"
          >
            <span className="text-center typography-caption text-TextFillColorSecondary">
              {sample.label}
            </span>
            <div className="grid min-h-control-large w-full min-w-0 place-items-center">
              {renderSample(sample)}
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
