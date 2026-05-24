"use client";

import { cn } from "@/lib/utils/cn";

interface PlayButtonProps {
  isPlaying: boolean;
  onClick: () => void;
  size?: "sm" | "md" | "lg";
  className?: string;
  "aria-label"?: string;
}

const SIZE = {
  sm: "w-8 h-8 text-xs",
  md: "w-12 h-12 text-base",
  lg: "w-16 h-16 text-lg",
};

export function PlayButton({
  isPlaying,
  onClick,
  size = "md",
  className,
  ...rest
}: PlayButtonProps) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={cn(
        "rounded-full bg-primary text-on-primary inline-flex items-center justify-center font-bold hover:bg-primary-container transition-colors shadow-lg",
        SIZE[size],
        className,
      )}
      aria-label={rest["aria-label"] ?? (isPlaying ? "Pause" : "Play")}
    >
      {isPlaying ? "❚❚" : "▶"}
    </button>
  );
}
