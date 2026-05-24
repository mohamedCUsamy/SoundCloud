"use client";

import { useRef, type MouseEvent } from "react";
import { usePlayerStore } from "@/lib/store/playerStore";
import { cn } from "@/lib/utils/cn";

/**
 * Reads peaks + progress directly from playerStore.
 * On click, calls setProgressPercent — which GlobalPlayer's effect then syncs
 * to the actual <audio>.currentTime. No local progress state here.
 */
export function Waveform({
  height = 96,
  className,
  trackId,
}: {
  height?: number;
  className?: string;
  /** If set, only renders when the current track matches; otherwise renders generic. */
  trackId?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const currentId = usePlayerStore((s) => s.currentTrack?.track_id);
  const peaks = usePlayerStore((s) => s.waveformPeaks);
  const progressSeconds = usePlayerStore((s) => s.progressSeconds);
  const durationSeconds = usePlayerStore((s) => s.durationSeconds);
  const setProgressPercent = usePlayerStore((s) => s.setProgressPercent);

  const isCurrent = !trackId || currentId === trackId;
  const pct =
    isCurrent && durationSeconds > 0
      ? Math.min(1, Math.max(0, progressSeconds / durationSeconds))
      : 0;

  function onClick(e: MouseEvent<HTMLDivElement>) {
    if (!isCurrent) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    setProgressPercent(ratio);
  }

  // If we don't have peaks yet, show a flat placeholder
  const display = peaks.length > 0 ? peaks : Array(120).fill(0.15);
  const playedCount = Math.floor(display.length * pct);

  return (
    <div
      ref={ref}
      onClick={onClick}
      className={cn(
        "relative w-full flex items-end gap-px cursor-pointer select-none",
        className,
      )}
      style={{ height }}
      role="slider"
      aria-label="Waveform — seek"
      aria-valuemin={0}
      aria-valuemax={durationSeconds || 0}
      aria-valuenow={progressSeconds}
    >
      {display.map((peak, i) => {
        const isPlayed = i < playedCount;
        const barHeight = Math.max(2, peak * height);
        return (
          <span
            key={i}
            className={cn(
              "flex-1 rounded-sm transition-colors",
              isPlayed ? "bg-waveform-active" : "bg-waveform-inactive",
            )}
            style={{ height: barHeight }}
          />
        );
      })}
    </div>
  );
}
