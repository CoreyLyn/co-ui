import type { ComponentProps } from "react";
import { Slot } from "radix-ui";
import { cn } from "../../lib/cn";

export type SectionTitleProps = ComponentProps<"h2"> & {
  /** 换成其他级别的标题时用，例如 `<SectionTitle asChild><h3>…</h3></SectionTitle>`。 */
  asChild?: boolean;
};

/** 页面内一组内容的小标题。 */
export function SectionTitle({ className, asChild = false, ...props }: SectionTitleProps) {
  const Comp = asChild ? Slot.Root : "h2";
  return (
    <Comp
      data-slot="section-title"
      className={cn("mt-7 mb-1 text-md font-semibold text-fg-muted", className)}
      {...props}
    />
  );
}
