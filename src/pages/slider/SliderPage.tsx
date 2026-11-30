import { useState } from "react";
import { Slider, type SliderRange } from "@/components/primitives/Slider";
import { InputControlComparisons } from "@/pages/input-control/InputControlComparisons";
import { TextFieldGalleryLayout } from "@/pages/text-field/TextFieldGalleryLayout";
import { sliderExample, sliderVariants } from "./sliderPageData";

export function SliderPage() {
  const [volume, setVolume] = useState(40);
  const [priceRange, setPriceRange] = useState<SliderRange>([25, 75]);

  return (
    <TextFieldGalleryLayout
      {...sliderExample}
      sample={
        <div className="grid gap-4 lg:grid-cols-2">
          <Slider
            label={`Volume · ${volume}%`}
            aria-label="Volume"
            value={volume}
            step={5}
            onValueChange={setVolume}
          />
          <Slider
            label={`Price range · $${priceRange[0]}–$${priceRange[1]}`}
            value={priceRange}
            step={5}
            thumbLabels={["Minimum price", "Maximum price"]}
            onValueChange={setPriceRange}
          />
        </div>
      }
    >
      <InputControlComparisons
        variants={sliderVariants}
        defaultValue={40}
        renderControl={(props, value) =>
          typeof value === "number" ? (
            <Slider {...props} defaultValue={value} />
          ) : (
            <Slider
              {...props}
              defaultValue={value}
              thumbLabels={["Lower value", "Upper value"]}
            />
          )
        }
      />
    </TextFieldGalleryLayout>
  );
}
