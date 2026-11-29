import { Radio } from "@base-ui/react/radio";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";
import { useId, type ReactNode } from "react";

const itemStyles = cva(
  [
    "group relative flex w-full min-w-0 items-center gap-3 rounded-sm pe-3 ps-4 text-start text-TextFillColorPrimary",
    "bg-[color:var(--list-item-fill)] [--list-item-fill:var(--color-SubtleFillColorTransparent)]",
    "data-checked:[--list-item-fill:var(--color-SubtleFillColorSecondary)]",
    "[&:not([data-disabled],[data-checked]):is(:hover,[data-preview-state=hover])]:[--list-item-fill:var(--color-SubtleFillColorSecondary)]",
    "[&:not([data-disabled],[data-checked]):is(:active,[data-preview-state=pressed])]:[--list-item-fill:var(--color-SubtleFillColorTertiary)]",
    "[&[data-checked]:not([data-disabled]):is(:hover,[data-preview-state=hover]):not(:active,[data-preview-state=pressed])]:[--list-item-fill:var(--color-SubtleFillColorTertiary)]",
    "data-disabled:text-TextFillColorDisabled",
    "before:pointer-events-none before:absolute before:start-0 before:h-4 before:w-[3px] before:rounded-full",
    "data-checked:before:bg-AccentFillColorDefault data-[checked]:data-disabled:before:bg-AccentFillColorDisabled data-checked:before:duration-300 data-checked:before:min-h-0 data-checked:before:h-2/5",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:z-1",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:outline-2",
    "[&:not([data-disabled]):is(:focus-visible,[data-preview-state=focus])]:outline-FocusStrokeColorOuter",
    "outline-offset-1 shadow-FocusStrokeColorInner [&:is(:focus-visible,[data-preview-state=focus])]:shadow-[0_0_0_1px_var(--tw-shadow-color)]",
    "forced-colors:data-checked:before:[forced-color-adjust:none] forced-colors:data-checked:before:bg-SystemColorHighlightColor",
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

export type ListViewItemProps = Omit<
  Radio.Root.Props<string>,
  "className" | "render" | "nativeButton"
> &
  VariantProps<typeof itemStyles> & {
    className?: string;
    startIcon?: ReactNode;
    description?: ReactNode;
    endContent?: ReactNode;
    "data-preview-state"?: "hover" | "pressed" | "focus";
  };

export function ListViewItem({
  children,
  className,
  description,
  endContent,
  size,
  startIcon,
  "aria-label": label,
  "aria-labelledby": labelledBy,
  "aria-describedby": describedBy,
  ...props
}: ListViewItemProps) {
  const itemId = useId();
  const hasDescription = description != null;
  const hasEndContent = endContent != null;
  const descriptionIds = [
    hasDescription && `${itemId}-description`,
    hasEndContent && `${itemId}-end`,
    describedBy,
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Radio.Root
      {...props}
      aria-label={label}
      aria-labelledby={labelledBy ?? (label ? undefined : `${itemId}-label`)}
      aria-describedby={descriptionIds || undefined}
      className={cn(itemStyles({ size: size ?? undefined }), className)}
    >
      {startIcon != null && (
        <span
          aria-hidden="true"
          className="inline-flex size-4 shrink-0 [&>*]:size-full"
        >
          {startIcon}
        </span>
      )}
      <span className="grid min-w-0 flex-1 wrap-anywhere">
        <span id={`${itemId}-label`}>{children}</span>
        {hasDescription && (
          <span
            id={`${itemId}-description`}
            className="text-xs/4 text-TextFillColorSecondary group-data-disabled:text-TextFillColorDisabled"
          >
            {description}
          </span>
        )}
      </span>
      {hasEndContent && (
        <span
          id={`${itemId}-end`}
          className="max-w-1/3 wrap-anywhere text-xs/4 text-TextFillColorSecondary group-data-disabled:text-TextFillColorDisabled"
        >
          {endContent}
        </span>
      )}
    </Radio.Root>
  );
}
