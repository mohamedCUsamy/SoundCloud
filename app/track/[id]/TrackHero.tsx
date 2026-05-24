"use client";

import { useEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { usePlayerStore } from "@/lib/store/playerStore";
import { Waveform } from "@/components/player/Waveform";
import { formatDuration, formatRelative } from "@/lib/utils/format";
import type { Track } from "@/lib/types";

/**
 * Track hero — gradient bg with cover-art accent, large play button,
 * title block, big waveform underneath. Both Waveform and GlobalPlayer
 * read `playerStore.progressSeconds` and seek via `setProgressPercent`.
 */
export function TrackHero({
  track,
  artist,
}: {
  track: Track;
  artist: { username: string; display_name: string };
}) {
  const currentId = usePlayerStore((s) => s.currentTrack?.track_id);
  const loadTrack = usePlayerStore((s) => s.loadTrack);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const toggle = usePlayerStore((s) => s.toggle);

  useEffect(() => {
    if (currentId !== track.track_id) {
      void loadTrack(track.track_id, track);
    }
  }, [track, currentId, loadTrack]);

  const isCurrent = currentId === track.track_id;

  return (
    <section
      className="relative min-h-[380px] p-8 flex justify-between gap-6 overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,85,0,0.85) 0%, rgba(80,30,5,0.95) 60%, rgba(20,15,15,1) 100%)",
      }}
    >
      <div className="flex-1 flex flex-col min-w-0 justify-between">
        <div className="flex items-start gap-6">
          <button
            type="button"
            onClick={() => (isCurrent ? toggle() : loadTrack(track.track_id, track))}
            className="w-16 h-16 rounded-full bg-primary text-white flex items-center justify-center shadow-lg hover:bg-primary-container shrink-0"
            aria-label={isCurrent && isPlaying ? "Pause" : "Play"}
          >
            <Icon
              name={isCurrent && isPlaying ? "pause" : "play_arrow"}
              size={32}
              filled
            />
          </button>

          <div className="space-y-2 min-w-0">
            <h1 className="text-2xl md:text-display-lg font-semibold bg-black/60 inline-block px-2 py-1 text-white leading-snug max-w-2xl">
              {track.title}
            </h1>
            <div>
              <span className="bg-black/60 px-2 py-1 text-on-surface text-body-lg">
                {artist.display_name}
              </span>
            </div>
            {track.genre && (
              <div>
                <span className="bg-black/40 px-3 py-1 text-body-sm rounded-full text-on-surface">
                  # {track.genre}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Waveform inside hero */}
        <div className="mt-8 relative">
          <Waveform trackId={track.track_id} height={96} />
          <div className="flex justify-between mt-2 text-[10px] text-on-surface">
            <span className="bg-black/50 px-1">0:00</span>
            <span className="bg-black/50 px-1">
              {formatDuration(track.duration_seconds)}
            </span>
          </div>
        </div>
      </div>

      {/* Cover art */}
      <div className="hidden md:block w-[260px] h-[260px] lg:w-[340px] lg:h-[340px] shrink-0 self-start">
        {track.cover_image_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={track.cover_image_url}
            alt={track.title}
            className="w-full h-full object-cover rounded-sm shadow-2xl"
          />
        ) : (
          <div className="w-full h-full bg-surface-container-high rounded-sm" />
        )}
      </div>

      <div className="absolute top-6 right-6 text-body-sm text-on-surface">
        {formatRelative(track.release_date ?? null) || ""}
      </div>
    </section>
  );
}
