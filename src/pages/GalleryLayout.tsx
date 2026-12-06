import { GalleryExample } from "@/pages/CodeExample";
import type { ReactNode } from "react";
import { GalleryHeader } from "@/pages/GalleryHeader";

type GalleryLayoutProps = {
  title: string;
  description: string;
  source: string;
  sourceLabel?: string;
  example: string;
  children: ReactNode;
};

const panelStyle =
  "rounded-lg border border-CardStrokeColorDefault bg-CardBackgroundFillColorDefault";

export function GalleryLayout({
  title,
  description,
  source,
  sourceLabel = "WinUI Gallery",
  example,
  children,
}: GalleryLayoutProps) {
  return (
    <div className="space-y-10">
      <GalleryHeader title={title} description={description} sources={[{ label: sourceLabel, href: source }]} />

      {children}

      <GalleryExample>{example}</GalleryExample>
    </div>
  );
}

export function GallerySamples<Sample extends { label: string }>({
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
