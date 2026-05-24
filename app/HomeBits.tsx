"use client";

import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { usePlayerStore } from "@/lib/store/playerStore";
import { formatCount } from "@/lib/utils/format";
import type { FeedTrackItem, Track } from "@/lib/types";

function feedToTrack(f: FeedTrackItem): Track {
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

export function GenreCard({
  track,
  label,
}: {
  track: FeedTrackItem;
  label: string;
}) {
  const loadTrack = usePlayerStore((s) => s.loadTrack);
  return (
    <div className="shrink-0 w-[184px]">
      <div className="aspect-square relative rounded-sm overflow-hidden mb-2 group cursor-pointer">
        {track.cover_image_url && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.cover_image_url}
            alt={label}
            className="w-full h-full object-cover"
          />
        )}
        <div
          className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
          onClick={() => loadTrack(track.track_id, feedToTrack(track))}
        >
          <Icon name="play_circle" size={56} filled className="text-white" />
        </div>
      </div>
      <Link
        href={`/track/${track.track_id}`}
        className="block font-bold text-body-md text-on-surface truncate hover:underline"
      >
        {label}
      </Link>
      <p className="text-body-sm text-text-secondary">Trending Music</p>
    </div>
  );
}

export function BuzzingCard({
  username,
  tagline,
}: {
  username: string;
  tagline: string;
}) {
  return (
    <Link
      href={`/artist/${username}`}
      className="shrink-0 w-[184px] group cursor-pointer"
    >
      <div className="aspect-square relative rounded-sm overflow-hidden mb-2 border border-border bg-gradient-to-br from-primary via-primary-container to-surface-container-low">
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4">
          <span className="text-[28px] text-white font-black italic tracking-tighter uppercase leading-none">
            BUZZING
          </span>
          <span className="mt-auto px-4 py-1 bg-white text-black text-[11px] font-bold rounded-full">
            {tagline}
          </span>
        </div>
      </div>
    </Link>
  );
}

export function SidebarCard({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h4 className="text-body-sm font-bold text-text-secondary uppercase tracking-wider">
          {title}
        </h4>
        {action}
      </div>
      {children}
    </div>
  );
}

export function ArtistFollowRow({
  username,
  displayName,
  followers,
  tracks,
}: {
  username: string;
  displayName: string;
  followers: number;
  tracks: number;
}) {
  return (
    <div className="flex items-center gap-3">
      <Link
        href={`/artist/${username}`}
        className="w-12 h-12 rounded-full overflow-hidden shrink-0"
      >
        <Avatar name={displayName} size={48} className="!w-12 !h-12" />
      </Link>
      <div className="flex-1 min-w-0">
        <Link href={`/artist/${username}`} className="block">
          <div className="flex items-center gap-1">
            <span className="text-body-md font-bold text-on-surface truncate">
              {displayName}
            </span>
            <Icon name="verified" size={16} filled className="text-link-blue" />
          </div>
        </Link>
        <div className="flex items-center gap-2 text-text-secondary text-[11px]">
          <span className="flex items-center gap-0.5">
            <Icon name="group" size={12} /> {formatCount(followers)}
          </span>
          <span className="flex items-center gap-0.5">
            <Icon name="queue_music" size={12} /> {tracks}
          </span>
        </div>
      </div>
      <button
        type="button"
        className="px-4 py-1.5 border border-border rounded text-body-sm font-bold text-on-surface hover:bg-surface-container"
      >
        Follow
      </button>
    </div>
  );
}
