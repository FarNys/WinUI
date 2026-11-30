import { cva, type VariantProps } from "class-variance-authority";

export const listViewItemStyles = cva(
  [
    "group relative flex w-full min-w-0 items-center gap-3 rounded-sm pe-3 ps-4 text-start text-TextFillColorPrimary",
    "bg-[color:var(--list-item-fill)] [--list-item-fill:var(--color-SubtleFillColorTransparent)]",
    "[&:is([data-checked],[aria-current=page])]:[--list-item-fill:var(--color-SubtleFillColorSecondary)]",
    "[&:not([data-disabled],[data-checked],[aria-current=page]):is(:hover,[data-preview-state=hover])]:[--list-item-fill:var(--color-SubtleFillColorSecondary)]",
    "[&:not([data-disabled],[data-checked],[aria-current=page]):is(:active,[data-preview-state=pressed])]:[--list-item-fill:var(--color-SubtleFillColorTertiary)]",
    "[&:is([data-checked],[aria-current=page]):not([data-disabled]):is(:hover,[data-preview-state=hover]):not(:active,[data-preview-state=pressed])]:[--list-item-fill:var(--color-SubtleFillColorTertiary)]",
    "data-disabled:text-TextFillColorDisabled",
    "before:pointer-events-none before:absolute before:start-0 before:h-4 before:w-[3px] before:rounded-full",
    "[&:is([data-checked],[aria-current=page])]:before:bg-AccentFillColorDefault data-[checked]:data-disabled:before:bg-AccentFillColorDisabled data-checked:before:duration-300 data-checked:before:min-h-0 [&:is([data-checked],[aria-current=page])]:before:h-2/5",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:z-1",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:outline-2",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:outline-FocusStrokeColorOuter",
    "outline-offset-1 shadow-FocusStrokeColorInner [&:is(:focus-visible,[data-preview-state=focus])]:shadow-[0_0_0_1px_var(--tw-shadow-color)]",
    "forced-colors:[&:is([data-checked],[aria-current=page])]:before:[forced-color-adjust:none] forced-colors:[&:is([data-checked],[aria-current=page])]:before:bg-SystemColorHighlightColor",
    "forced-colors:data-[checked]:data-disabled:before:bg-SystemColorGrayTextColor",
  ],
  {
    variants: {
      size: {
        xsmall: "min-h-control-xsmall py-1 text-xs/4",
        small: "min-h-control-small py-1 text-sm/5",
        medium: "min-h-control-medium py-1 text-sm/5",
        large: "min-h-control-large py-2 text-sm/5",
      },
    },
    defaultVariants: { size: "medium" },
  },
);

export type ListViewItemVariants = VariantProps<typeof listViewItemStyles>;
