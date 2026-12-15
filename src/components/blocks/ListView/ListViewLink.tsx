import { cn } from "cn";
import { NavLink, type NavLinkProps } from "@/components/navigation";
import { listViewItemStyles, type ListViewItemVariants } from "./listViewItemStyles";

export type ListViewLinkProps = Omit<NavLinkProps, "className"> &
  ListViewItemVariants & {
    className?: string;
  };

export function ListViewLink({ className, size, ...props }: ListViewLinkProps) {
  return (
    <NavLink
      {...props}
      className={cn(
        listViewItemStyles({ size: size ?? undefined }),
        "wrap-anywhere aria-[current=page]:font-semibold",
        className,
      )}
    />
  );
}
