"use client";

import { useEffect, useRef } from "react";
import { usePlayerStore } from "@/lib/store/playerStore";
import { formatDuration } from "@/lib/utils/format";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/utils/cn";

/**
 * Single hidden <audio> element. Two-way sync with playerStore.
 * Layout follows the Stitch persistent-player design: transport controls (left),
 * progress bar (center), current-track meta (right).
 */
export function GlobalPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = usePlayerStore((s) => s.currentTrack);
  const isPlaying = usePlayerStore((s) => s.isPlaying);
  const progressSeconds = usePlayerStore((s) => s.progressSeconds);
  const durationSeconds = usePlayerStore((s) => s.durationSeconds);
  const volume = usePlayerStore((s) => s.volume);
  const isMuted = usePlayerStore((s) => s.isMuted);

  const pause = usePlayerStore((s) => s.pause);
  const toggle = usePlayerStore((s) => s.toggle);
  const tick = usePlayerStore((s) => s.tick);
  const setDuration = usePlayerStore((s) => s.setDuration);
  const setProgressPercent = usePlayerStore((s) => s.setProgressPercent);
  const next = usePlayerStore((s) => s.next);
  const prev = usePlayerStore((s) => s.prev);

  useEffect(() => {
    const el = audioRef.current;
    if (!el || !currentTrack) return;
    if (isPlaying) el.play().catch(() => pause());
    else el.pause();
  }, [isPlaying, currentTrack, pause]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    if (Math.abs(el.currentTime - progressSeconds) > 0.5) {
      el.currentTime = progressSeconds;
    }
  }, [progressSeconds]);

  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.muted = isMuted;
  }, [volume, isMuted]);

  const pct =
    durationSeconds > 0
      ? Math.min(1, Math.max(0, progressSeconds / durationSeconds))
      : 0;

  return (
    <>
      <audio
        ref={audioRef}
        src={currentTrack?.stream_url ?? undefined}
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (el) tick(el.currentTime);
        }}
        onLoadedMetadata={() => {
          const el = audioRef.current;
          if (el && Number.isFinite(el.duration)) setDuration(el.duration);
        }}
        onEnded={() => {
          pause();
          next();
        }}
        preload="metadata"
        hidden
      />
      <footer
        className="fixed bottom-0 inset-x-0 z-30 h-player-h flex items-center px-4 border-t border-border"
        style={{ backgroundColor: "var(--player-bg)" }}
        data-purpose="persistent-player"
      >
        <div className="w-full max-w-7xl mx-auto flex items-center gap-4">
          {/* Transport (left) */}
          <div className="flex items-center gap-3 w-[200px] shrink-0">
            <button
              type="button"
              onClick={prev}
              disabled={!currentTrack}
              className="text-on-surface hover:text-primary disabled:opacity-40"
              aria-label="Previous"
            >
              <Icon name="skip_previous" size={22} />
            </button>
            <button
              type="button"
              onClick={toggle}
              disabled={!currentTrack}
              className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center disabled:opacity-40 hover:scale-105 transition-transform"
              aria-label={isPlaying ? "Pause" : "Play"}
            >
              <Icon
                name={isPlaying ? "pause" : "play_arrow"}
                size={24}
                filled
              />
            </button>
            <button
              type="button"
              onClick={next}
              disabled={!currentTrack}
              className="text-on-surface hover:text-primary disabled:opacity-40"
              aria-label="Next"
            >
              <Icon name="skip_next" size={22} />
            </button>
            <button
              type="button"
              className="hidden md:inline text-text-secondary hover:text-on-surface"
              aria-label="Shuffle"
            >
              <Icon name="shuffle" size={18} />
            </button>
            <button
              type="button"
              className="hidden md:inline text-text-secondary hover:text-on-surface"
              aria-label="Repeat"
            >
              <Icon name="repeat" size={18} />
            </button>
          </div>

          {/* Progress (center) */}
          <div className="flex-1 flex items-center gap-3">
            <span className="text-label-sm text-primary tabular-nums w-10 text-right">
              {formatDuration(progressSeconds)}
            </span>
            <div
              role="slider"
              aria-label="Seek"
              aria-valuemin={0}
              aria-valuemax={durationSeconds || 0}
              aria-valuenow={progressSeconds}
              className="flex-1 h-1 rounded-full bg-surface-container-high cursor-pointer relative group"
              onClick={(e) => {
                const rect = e.currentTarget.getBoundingClientRect();
                setProgressPercent((e.clientX - rect.left) / rect.width);
              }}
            >
              <div
                className="absolute inset-y-0 left-0 bg-primary rounded-full"
                style={{ width: `${pct * 100}%` }}
              />
              <div
                className="absolute -top-1 w-3 h-3 rounded-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
                style={{ left: `calc(${pct * 100}% - 6px)` }}
              />
            </div>
            <span className="text-label-sm text-text-secondary tabular-nums w-10">
              {formatDuration(durationSeconds)}
            </span>
            <button
              type="button"
              className="text-text-secondary hover:text-on-surface hidden md:inline"
              aria-label="Volume"
            >
              <Icon
                name={isMuted ? "volume_off" : "volume_up"}
                size={18}
              />
            </button>
          </div>

          {/* Track info (right) */}
          <div className="hidden md:flex items-center gap-2 w-[260px] justify-end">
            <div className="w-8 h-8 rounded overflow-hidden bg-surface-container-high shrink-0">
              {currentTrack?.cover_image_url ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={currentTrack.cover_image_url}
                  alt=""
                  className="w-full h-full object-cover"
                />
              ) : null}
            </div>
            <div className="min-w-0 leading-tight">
              <div className="text-body-sm text-text-secondary truncate">
                {currentTrack ? "soundstream" : ""}
              </div>
              <div className="text-body-sm text-on-surface font-semibold truncate">
                {currentTrack?.title ?? "Nothing playing"}
              </div>
            </div>
            <div className="flex items-center gap-2 text-text-secondary ml-2">
              <button type="button" aria-label="Like" className="hover:text-primary">
                <Icon name="favorite" size={18} />
              </button>
              <button type="button" aria-label="Queue" className="hover:text-on-surface">
                <Icon name="queue_music" size={18} />
              </button>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
