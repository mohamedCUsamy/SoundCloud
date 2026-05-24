import { create } from "zustand";
import { getPlayback } from "../api/tracks";
import type { Track } from "../types";

/**
 * Global playback state. Single source of truth for:
 *   - the hidden <audio> element owned by GlobalPlayer
 *   - the GlobalPlayer footer UI (current track + progress)
 *   - the Waveform component on the Track page (reads progress + writes via seek)
 *
 * Components MUST read progressSeconds/durationSeconds from here. They MUST
 * call setProgress/setProgressPercent to seek — never set local state.
 */

export interface PlayerState {
  currentTrack: Track | null;
  queue: Track[];
  queueIndex: number;

  isPlaying: boolean;
  /** Seconds from start of track. */
  progressSeconds: number;
  /** Track length in seconds. 0 until loaded. */
  durationSeconds: number;
  /** 0..1 */
  volume: number;
  isMuted: boolean;

  /** Loaded waveform peaks for the current track. */
  waveformPeaks: number[];

  // Actions
  loadTrack: (trackId: string, track?: Track) => Promise<void>;
  setQueue: (tracks: Track[], startIndex?: number) => void;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  /** Seek to an absolute position in seconds. */
  setProgress: (seconds: number) => void;
  /** Seek to a fraction 0..1 of total duration. */
  setProgressPercent: (percent: number) => void;
  /** Called by the audio element on timeupdate. Never call from UI. */
  tick: (seconds: number) => void;
  /** Called once the audio metadata loads with the real duration. */
  setDuration: (seconds: number) => void;
  next: () => void;
  prev: () => void;
  setVolume: (v: number) => void;
  toggleMute: () => void;
}

export const usePlayerStore = create<PlayerState>((set, get) => ({
  currentTrack: null,
  queue: [],
  queueIndex: -1,
  isPlaying: false,
  progressSeconds: 0,
  durationSeconds: 0,
  volume: 0.8,
  isMuted: false,
  waveformPeaks: [],

  async loadTrack(trackId, track) {
    const playback = await getPlayback(trackId);
    const t: Track = track ?? {
      track_id: playback.track_id,
      title: playback.title,
      description: playback.description,
      genre: playback.genre,
      tags: playback.tags,
      release_date: playback.release_date,
      cover_image_url: playback.cover_image_url,
      stream_url: playback.stream_url,
      user_id: "",
      visibility: "public",
      processing_status: playback.processing_status,
      play_count: playback.play_count,
      duration_seconds: playback.duration_seconds,
    };
    set({
      currentTrack: t,
      waveformPeaks: playback.waveform.peaks,
      durationSeconds: playback.duration_seconds ?? 0,
      progressSeconds: 0,
      isPlaying: true,
    });
  },

  setQueue(tracks, startIndex = 0) {
    set({ queue: tracks, queueIndex: startIndex });
  },

  play() {
    set({ isPlaying: true });
  },
  pause() {
    set({ isPlaying: false });
  },
  toggle() {
    set((s) => ({ isPlaying: !s.isPlaying }));
  },

  setProgress(seconds) {
    const dur = get().durationSeconds || 0;
    const clamped = Math.max(0, Math.min(seconds, dur || seconds));
    set({ progressSeconds: clamped });
  },
  setProgressPercent(percent) {
    const dur = get().durationSeconds || 0;
    const clamped = Math.max(0, Math.min(1, percent));
    set({ progressSeconds: clamped * dur });
  },

  tick(seconds) {
    set({ progressSeconds: seconds });
  },
  setDuration(seconds) {
    set({ durationSeconds: seconds });
  },

  next() {
    const { queue, queueIndex } = get();
    if (queueIndex < 0 || queueIndex >= queue.length - 1) return;
    const idx = queueIndex + 1;
    const t = queue[idx];
    set({
      queueIndex: idx,
      currentTrack: t,
      progressSeconds: 0,
      isPlaying: true,
    });
  },
  prev() {
    const { queue, queueIndex } = get();
    if (queueIndex <= 0) {
      set({ progressSeconds: 0 });
      return;
    }
    const idx = queueIndex - 1;
    const t = queue[idx];
    set({
      queueIndex: idx,
      currentTrack: t,
      progressSeconds: 0,
      isPlaying: true,
    });
  },

  setVolume(v) {
    set({ volume: Math.max(0, Math.min(1, v)), isMuted: false });
  },
  toggleMute() {
    set((s) => ({ isMuted: !s.isMuted }));
  },
}));
