import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_ALBUM_DETAILS, MOCK_ALBUMS } from "./mock/tracks";
import type { Album, AlbumDetail } from "../types";

export async function listArtistAlbums(userId: string): Promise<Album[]> {
  if (useMockApi()) {
    return MOCK_ALBUMS.filter((_, i) => i % 2 === 0);
  }
  return apiClient.get(`/albums?user_id=${encodeURIComponent(userId)}`);
}

export async function getAlbumDetail(albumId: string): Promise<AlbumDetail> {
  if (useMockApi()) {
    const detail = MOCK_ALBUM_DETAILS[albumId];
    if (!detail) throw new Error(`Mock album not found: ${albumId}`);
    return detail;
  }
  return apiClient.get(`/albums/${albumId}`);
}
