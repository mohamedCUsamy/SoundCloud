"use client";

import Link from "next/link";
import { PlayButton } from "@/components/ui/PlayButton";
import { usePlayerStore } from "@/lib/store/playerStore";
import { formatCount, formatDuration } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { Track } from "@/lib/types";

interface TrackRowProps {
  track: Track;
  index?: number;
  className?: string;
}

export function TrackRow({ track, index, className }: TrackRowProps) {
  const currentId = usePlayerStore((s) => s.currentTrack?.track_id);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const loadTrack = usePlayerStore((s) => s.loadTrack);
  const toggle = usePlayerStore((s) => s.toggle);

  const active = currentId === track.track_id;

  async function handlePlay() {
    if (active) toggle();
    else await loadTrack(track.track_id, track);
  }

  return (
    <div
      className={cn(
        "flex items-center gap-4 px-3 h-16 rounded hover:bg-surface-container",
        active && "bg-surface-container",
        className,
      )}
    >
      {index != null && (
        <span className="w-6 text-label-sm text-text-secondary text-right tabular-nums">
          {index}
        </span>
      )}
      <div className="relative w-12 h-12 rounded bg-surface-container-high overflow-hidden shrink-0">
        {track.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.cover_image_url}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/40 opacity-0 hover:opacity-100 transition-opacity flex items-center justify-center">
          <PlayButton isPlaying={active && isPlaying} onClick={handlePlay} size="sm" />
        </div>
      </div>
      <Link
        href={`/track/${track.track_id}`}
        className="flex-1 min-w-0 text-text-primary hover:underline truncate text-body-md"
      >
        {track.title}
      </Link>
      <span className="hidden md:block text-label-sm text-text-secondary tabular-nums w-20 text-right">
        {formatCount(track.play_count)} plays
      </span>
      <span className="hidden md:block text-label-sm text-text-secondary tabular-nums w-16 text-right">
        {formatDuration(track.duration_seconds)}
      </span>
    </div>
  );
}
