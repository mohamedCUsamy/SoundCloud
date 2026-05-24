"use client";

import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils/cn";

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  active?: boolean;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(
  ({ className, active, ...rest }, ref) => (
    <button
      ref={ref}
      type="button"
      className={cn(
        "h-9 px-3 inline-flex items-center gap-2 rounded text-label-lg",
        active
          ? "bg-primary text-on-primary"
          : "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5",
        className,
      )}
      {...rest}
    />
  ),
);
IconButton.displayName = "IconButton";
