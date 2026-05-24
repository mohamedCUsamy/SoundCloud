"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { PlayButton } from "@/components/ui/PlayButton";
import { usePlayerStore } from "@/lib/store/playerStore";
import { formatCount, formatDuration } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { FeedTrackItem, Track } from "@/lib/types";

type CardTrack =
  | (Track & { artist?: { username: string; display_name: string } })
  | FeedTrackItem;

type Size = "sm" | "md" | "lg";

const SIZES: Record<Size, { cover: string; title: string }> = {
  sm: { cover: "w-32 h-32", title: "text-label-lg" },
  md: { cover: "w-44 h-44", title: "text-body-md" },
  lg: { cover: "w-60 h-60", title: "text-body-lg" },
};

export function TrackCard({
  track,
  size = "md",
  className,
}: {
  track: CardTrack;
  size?: Size;
  className?: string;
}) {
  const router = useRouter();
  const currentId = usePlayerStore((s) => s.currentTrack?.track_id);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const loadTrack = usePlayerStore((s) => s.loadTrack);
  const toggle = usePlayerStore((s) => s.toggle);

  const active = currentId === track.track_id;
  const sz = SIZES[size];

  async function handlePlay() {
    if (active) {
      toggle();
    } else {
      await loadTrack(track.track_id, asTrack(track));
    }
  }

  return (
    <div className={cn("group flex flex-col gap-2", className)}>
      <div className={cn("relative shrink-0 rounded overflow-hidden bg-surface-container-high", sz.cover)}>
        {track.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.cover_image_url}
            alt=""
            className="w-full h-full object-cover"
          />
        ) : null}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
          <PlayButton
            isPlaying={active && isPlaying}
            onClick={handlePlay}
            size={size === "sm" ? "sm" : "md"}
          />
        </div>
        {track.duration_seconds != null && (
          <span className="absolute bottom-1.5 right-1.5 text-label-sm bg-black/70 text-text-primary px-1.5 py-0.5 rounded">
            {formatDuration(track.duration_seconds)}
          </span>
        )}
      </div>
      <div className="min-w-0">
        <Link
          href={`/track/${track.track_id}`}
          className={cn("block truncate font-semibold text-text-primary hover:underline", sz.title)}
        >
          {track.title}
        </Link>
        <div className="text-label-sm text-text-secondary truncate">
          {"artist" in track && track.artist
            ? track.artist.display_name
            : "Unknown artist"}
        </div>
        <div className="text-label-sm text-text-secondary mt-0.5">
          {formatCount(track.play_count)} plays
          {"like_count" in track && ` · ${formatCount(track.like_count)} likes`}
        </div>
      </div>
    </div>
  );
}

function asTrack(t: CardTrack): Track {
  if ("user_id" in t) return t as Track;
  const f = t as FeedTrackItem;
  return {
    track_id: f.track_id,
    title: f.title,
    description: f.description,
    genre: f.genre,
    tags: f.tags,
    release_date: f.release_date,
    cover_image_url: f.cover_image_url,
    stream_url: f.stream_url,
    user_id: f.artist.user_id,
    visibility: "public",
    processing_status: "ready",
    play_count: f.play_count,
    duration_seconds: f.duration_seconds,
  };
}
