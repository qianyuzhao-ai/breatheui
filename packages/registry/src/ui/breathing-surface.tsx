import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const breathingSurfaceVariants = cva(
  "relative rounded-2xl border border-border/80 bg-card text-card-foreground transition-all duration-300 ease-out",
  {
    variants: {
      elevation: {
        flat: "shadow-none",
        soft: "shadow-[0_1px_2px_rgba(0,0,0,0.03),0_8px_24px_-8px_rgba(0,0,0,0.05)]",
        floating:
          "shadow-[0_2px_6px_rgba(0,0,0,0.04),0_20px_44px_-12px_rgba(0,0,0,0.08)]",
      },
      padding: {
        none: "p-0",
        compact: "p-4",
        relaxed: "p-6 sm:p-8",
        spacious: "p-8 sm:p-10",
      },
      interactive: {
        true: "hover:-translate-y-0.5 hover:border-ring/40",
        false: "",
      },
    },
    defaultVariants: {
      elevation: "soft",
      padding: "relaxed",
      interactive: false,
    },
  }
);

export type BreathingSurfaceProps = React.ComponentProps<"div"> &
  VariantProps<typeof breathingSurfaceVariants>;

export function BreathingSurface({
  className,
  elevation,
  padding,
  interactive,
  ...props
}: BreathingSurfaceProps) {
  return (
    <div
      data-slot="breathing-surface"
      className={cn(
        breathingSurfaceVariants({ elevation, padding, interactive }),
        className
      )}
      {...props}
    />
  );
}

export { breathingSurfaceVariants };
