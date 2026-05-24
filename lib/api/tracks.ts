import { apiClient } from "./client";
import { useMockApi } from "./config";
import { mockPlayback, MOCK_TRACKS } from "./mock/tracks";
import type { PlaybackData, Track } from "../types";

export async function getTrack(trackId: string): Promise<Track> {
  if (useMockApi()) {
    const found = MOCK_TRACKS.find((t) => t.track_id === trackId);
    if (!found) throw new Error(`Mock track not found: ${trackId}`);
    return found;
  }
  return apiClient.get<Track>(`/tracks/${trackId}`);
}

export async function getPlayback(trackId: string): Promise<PlaybackData> {
  if (useMockApi()) {
    return mockPlayback(trackId);
  }
  return apiClient.get<PlaybackData>(`/tracks/${trackId}/playback`);
}
