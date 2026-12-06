import { GalleryHeader } from '@/pages/GalleryHeader'
import { Surface } from "@/components/primitives/Surface";
import { CodeExample } from "@/pages/CodeExample";
import {
  sampleParagraphs,
  surfaceExample,
  surfaceMaterials,
  surfaceSources,
} from "./surfacePageData";


export function SurfacePage() {
  return (
    <div className="space-y-10">
      <GalleryHeader
        title="Surface"
        description="Wrap content in a solid fill, softly shaded Acrylic, or a tinted Mica surface."
        sources={surfaceSources}
      />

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
