import { cn } from "cn";
import {
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
  type ChangeEvent,
  type ComponentPropsWithRef,
  type ReactNode,
} from "react";
import { AnimatedCheckIcon } from "@/components/icons/AnimatedCheckIcon";
import {
  selectionControlStyles,
  selectionIndicator,
  type InputControlStyleProps,
} from "@/components/primitives/inputControlStyles";
import { useInputFormReset } from "@/components/primitives/useInputFormReset";

export type CheckboxState = boolean | "indeterminate";

export type CheckboxProps = Omit<
  ComponentPropsWithRef<"input">,
  | "aria-checked"
  | "checked"
  | "children"
  | "defaultChecked"
  | "onChange"
  | "size"
  | "type"
> &
  InputControlStyleProps & {
    children?: ReactNode;
    checked?: CheckboxState;
    defaultChecked?: CheckboxState;
    isThreeState?: boolean;
    onCheckedChange?: (
      checked: CheckboxState,
      event: ChangeEvent<HTMLInputElement>,
    ) => void;
  };

export function Checkbox({
  children,
  className,
  style,
  size,
  dir,
  ref,
  checked,
  defaultChecked = false,
  isThreeState = false,
  onCheckedChange,
  "data-preview-state": previewState,
  ...props
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uncontrolledChecked, setUncontrolledChecked] =
    useState(defaultChecked);
  const current = checked ?? uncontrolledChecked;
  const mixed = current === "indeterminate";
  useImperativeHandle(ref, () => inputRef.current!, []);

  useLayoutEffect(() => {
    const input = inputRef.current!;
    input.indeterminate = mixed;
  }, [mixed]);

  useInputFormReset(inputRef, props.form, () => {
    const input = inputRef.current!;
    const restored = checked ?? defaultChecked;
    if (checked === undefined) setUncontrolledChecked(restored);
    input.checked = restored === true;
    input.indeterminate = restored === "indeterminate";
  });

  function handleChange(event: ChangeEvent<HTMLInputElement>) {
    if (event.nativeEvent.defaultPrevented) return;
    let next: CheckboxState = event.currentTarget.checked;
    if (isThreeState && current === true) next = "indeterminate";
    if (isThreeState && mixed) next = false;

    // Activation clears the native mixed state before dispatching change.
    event.currentTarget.indeterminate = (checked ?? next) === "indeterminate";
    if (checked === undefined) setUncontrolledChecked(next);
    onCheckedChange?.(next, event);
  }

  return (
    <label
      className={cn(selectionControlStyles({ size }), className)}
      style={style}
      dir={dir}
      data-preview-state={previewState}
    >
      <input
        {...props}
        ref={inputRef}
        type="checkbox"
        className="peer sr-only"
        checked={current === true}
        aria-checked={mixed ? "mixed" : undefined}
        onChange={handleChange}
      />
      <span
        aria-hidden
        className={cn(
          selectionIndicator,
          "size-5 rounded-sm text-(--selection-ink) peer-checked:border-transparent peer-checked:bg-(--selection-accent) peer-indeterminate:border-transparent peer-indeterminate:bg-(--selection-accent)",
          "motion-safe:transition-colors motion-safe:duration-[167ms] motion-safe:ease-[cubic-bezier(0.55,0.55,0,1)]",
        )}
      >
        <AnimatedCheckIcon
          state={mixed ? "indeterminate" : current ? "checked" : "unchecked"}
        />
      </span>
      {children != null && <span className="wrap-anywhere">{children}</span>}
    </label>
  );
}
