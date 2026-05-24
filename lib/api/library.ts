import { apiClient } from "./client";
import { useMockApi } from "./config";
import {
  MOCK_ALBUMS,
  MOCK_HISTORY,
  MOCK_PLAYLISTS,
  MOCK_USER_LIKES,
} from "./mock/tracks";
import type { Album, HistoryItem, Playlist, Track } from "../types";

export async function getLikes(): Promise<Track[]> {
  if (useMockApi()) return MOCK_USER_LIKES;
  return apiClient.get("/users/me/likes");
}

export async function getLikedAlbums(): Promise<Album[]> {
  if (useMockApi()) return MOCK_ALBUMS;
  return apiClient.get("/users/me/albums");
}

export async function getMyPlaylists(): Promise<Playlist[]> {
  if (useMockApi()) return MOCK_PLAYLISTS;
  return apiClient.get("/users/me/playlists");
}

export async function getHistory(): Promise<HistoryItem[]> {
  if (useMockApi()) return MOCK_HISTORY;
  return apiClient.get("/users/me/history");
}
