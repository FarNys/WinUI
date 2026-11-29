import { Radio } from "@base-ui/react/radio";
import { cn } from "cn";
import { useId, type ReactNode } from "react";
import { listViewItemStyles, type ListViewItemVariants } from "./listViewItemStyles";

export type ListViewItemProps = Omit<
  Radio.Root.Props<string>,
  "className" | "render" | "nativeButton"
> &
  ListViewItemVariants & {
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
      className={cn(listViewItemStyles({ size: size ?? undefined }), className)}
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
