"use client";

import { cn } from "@/lib/utils/cn";

interface AvatarProps {
  src?: string | null;
  name: string;
  size?: number;
  className?: string;
}

export function Avatar({ src, name, size = 40, className }: AvatarProps) {
  const initial = name.trim().charAt(0).toUpperCase() || "?";
  const style = { width: size, height: size, fontSize: Math.max(12, size * 0.4) };
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={name}
        style={style}
        className={cn("rounded-full object-cover bg-surface-container-high", className)}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={name}
      style={style}
      className={cn(
        "rounded-full bg-surface-container-high text-text-primary inline-flex items-center justify-center font-semibold",
        className,
      )}
    >
      {initial}
    </div>
  );
}
