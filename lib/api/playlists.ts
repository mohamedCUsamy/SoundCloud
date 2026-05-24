import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_PLAYLIST_DETAILS, MOCK_PLAYLISTS } from "./mock/tracks";
import type { Playlist, PlaylistDetail } from "../types";

export async function listUserPlaylists(userId: string): Promise<Playlist[]> {
  if (useMockApi()) {
    return MOCK_PLAYLISTS.filter((p) => p.user_id === userId || true);
  }
  return apiClient.get(`/playlists?user_id=${encodeURIComponent(userId)}`);
}

export async function getPlaylistDetail(
  playlistId: string,
): Promise<PlaylistDetail> {
  if (useMockApi()) {
    const detail = MOCK_PLAYLIST_DETAILS[playlistId];
    if (!detail) throw new Error(`Mock playlist not found: ${playlistId}`);
    return detail;
  }
  return apiClient.get(`/playlists/${playlistId}`);
}
