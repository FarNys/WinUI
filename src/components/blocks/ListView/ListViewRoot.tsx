import { RadioGroup } from "@base-ui/react/radio-group";
import { cn } from "cn";

export type ListViewRootProps = Omit<
  RadioGroup.Props<string | null>,
  "className" | "render"
> & {
  className?: string;
};

export function ListViewRoot({ className, ...props }: ListViewRootProps) {
  return (
    <RadioGroup
      {...props}
      className={cn("relative grid min-w-0 gap-0.5", className)}
    />
  );
}
