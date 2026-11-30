import { Surface } from "@/components/primitives/Surface";
import { CodeExample } from "@/pages/CodeExample";
import {
  sampleParagraphs,
  surfaceExample,
  surfaceMaterials,
  surfaceSources,
} from "./surfacePageData";

const sourceLink =
  "rounded-sm text-AccentTextFillColorPrimary underline underline-offset-2 hover:text-AccentTextFillColorSecondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-FocusStrokeColorOuter active:text-AccentTextFillColorTertiary";

export function SurfacePage() {
  return (
    <div className="space-y-10">
      <header>
        <h1 className="typography-title-large">Surface</h1>
        <p className="mt-2 max-w-2xl typography-body-large text-TextFillColorSecondary">
          Wrap content in a solid fill, softly shaded Acrylic, or a tinted Mica
          surface.
        </p>
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 typography-body">
          {surfaceSources.map(({ label, href }) => (
            <a key={href} className={sourceLink} href={href}>
              {label}
            </a>
          ))}
        </div>
      </header>

      <section aria-labelledby="surface-materials">
        <h2 id="surface-materials" className="mb-4 typography-subtitle">
          Materials
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))] gap-4">
          {surfaceMaterials.map(({ material, label }) => (
            <Surface
              key={material}
              material={material}
              className="min-w-0 space-y-3 rounded-lg border border-CardStrokeColorDefault p-4 forced-colors:border-SystemColorWindowTextColor"
            >
              <h3 className="typography-body-large-strong">{label}</h3>
              {sampleParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  lang="la"
                  className="typography-body text-TextFillColorSecondary"
                >
                  {paragraph}
                </p>
              ))}
            </Surface>
          ))}
        </div>
      </section>

      <section aria-labelledby="surface-code">
        <h2 id="surface-code" className="mb-4 typography-subtitle">
          React example
        </h2>
        <CodeExample>{surfaceExample}</CodeExample>
      </section>
    </div>
  );
}
