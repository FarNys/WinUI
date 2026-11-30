import { HyperlinkButton } from "@/components/primitives/HyperlinkButton";
import {
  ButtonGalleryLayout,
  ButtonGallerySamples,
} from "@/pages/button/ButtonGalleryLayout";
import { buttonSizes, buttonStates } from "@/pages/button/buttonPageData";
import {
  hyperlinkButtonExample,
  hyperlinkButtonSource,
} from "./hyperlinkButtonPageData";

export function HyperlinkButtonPage() {
  return (
    <ButtonGalleryLayout
      title="HyperlinkButton"
      description="Navigate to a page or website using a link with a button-sized target."
      source={hyperlinkButtonSource}
      example={hyperlinkButtonExample}
    >
      <ButtonGallerySamples
        title="States"
        samples={buttonStates}
        renderSample={({ preview, disabled }) => (
          <div
            inert={Boolean(preview)}
            aria-hidden={preview ? true : undefined}
            className="max-w-full"
          >
            <HyperlinkButton
              to="/components/button"
              data-preview-state={preview}
              disabled={disabled}
            >
              Explore Button
            </HyperlinkButton>
          </div>
        )}
      />
      <ButtonGallerySamples
        title="Sizes"
        samples={buttonSizes}
        renderSample={({ value }) => (
          <HyperlinkButton href="https://www.microsoft.com" size={value}>
            Open Microsoft
          </HyperlinkButton>
        )}
      />
    </ButtonGalleryLayout>
  );
}
