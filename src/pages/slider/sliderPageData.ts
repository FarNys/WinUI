import type { SliderRange } from "@/components/primitives/Slider";
import type { InputComparisonVariant } from "@/pages/input-control/InputControlComparisons";

export const sliderExample = {
  name: "Slider",
  description:
    "Choose a number or an interval by moving one or two thumbs along a track.",
  sampleTitle: "Single value and range",
  source:
    "https://github.com/microsoft/WinUI-Gallery/blob/main/WinUIGallery/Samples/Slider/SliderPage.xaml",
  example: `import { Slider } from '@/components/primitives/Slider'

<Slider label="Volume" defaultValue={40} step={5} />
<Slider
  label="Price range"
  defaultValue={[25, 75]}
  step={5}
  thumbLabels={['Minimum price', 'Maximum price']}
/>`,
};

export const sliderVariants: readonly InputComparisonVariant<
  number | SliderRange
>[] = [
  { label: "Single value", value: 40 },
  { label: "Range", value: [25, 75] },
];
