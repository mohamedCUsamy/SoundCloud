"use client";

import { cn } from "@/lib/utils/cn";

/** Renders a Material Symbol. Used everywhere in the Stitch designs. */
export function Icon({
  name,
  className,
  filled = false,
  size,
}: {
  name: string;
  className?: string;
  filled?: boolean;
  size?: number | string;
}) {
  const style: React.CSSProperties = {
    fontVariationSettings: filled
      ? '"FILL" 1, "wght" 400, "GRAD" 0, "opsz" 24'
      : '"FILL" 0, "wght" 400, "GRAD" 0, "opsz" 24',
  };
  if (size) {
    style.fontSize = typeof size === "number" ? `${size}px` : size;
  }
  return (
    <span className={cn("material-symbols-outlined", className)} style={style}>
      {name}
    </span>
  );
}
