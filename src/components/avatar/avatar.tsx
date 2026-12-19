import type { ComponentProps, ReactNode } from "react";
import { Avatar as Primitive } from "radix-ui";
import { cn } from "../../lib/cn";

export type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  src?: string;
  alt: string;
  fallback: ReactNode;
  size?: "sm" | "md" | "lg";
};

export function Avatar({ src, alt, fallback, size = "md", className, ...props }: AvatarProps) {
  return (
    <Primitive.Root
      {...props}
      data-slot="avatar"
      className={cn(
        "inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-selected font-medium text-fg",
        { sm: "size-6 text-xs", md: "size-8 text-md", lg: "size-10 text-lg" }[size],
        className,
      )}
    >
      <Primitive.Image data-slot="avatar-image" src={src} alt={alt} className="size-full object-cover" />
      <Primitive.Fallback
        data-slot="avatar-fallback"
        role={alt ? "img" : undefined}
        aria-label={alt || undefined}
        aria-hidden={!alt || undefined}
        className="inline-flex"
      >
        {fallback}
      </Primitive.Fallback>
    </Primitive.Root>
  );
}

export type AvatarGroupProps = ComponentProps<"div">;

export function AvatarGroup({ className, ...props }: AvatarGroupProps) {
  return (
    <div
      {...props}
      data-slot="avatar-group"
      className={cn("inline-flex items-center *:ring-2 *:ring-canvas *:not-first:-ms-2", className)}
    />
  );
}
