import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_FEED } from "./mock/tracks";
import type { TrackEngagementSummary } from "../types";

export async function getEngagement(
  trackId: string,
): Promise<TrackEngagementSummary> {
  if (useMockApi()) {
    const f = MOCK_FEED.find((t) => t.track_id === trackId);
    return {
      track_id: trackId,
      like_count: f?.like_count ?? 0,
      comment_count: f?.comment_count ?? 0,
      repost_count: f?.repost_count ?? 0,
      liked_by_me: f?.is_liked ?? false,
      reposted_by_me: f?.is_reposted ?? false,
    };
  }
  return apiClient.get(`/engagement/tracks/${trackId}/summary`);
}

export async function likeTrack(trackId: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.post(`/engagement/tracks/${trackId}/like`);
}
export async function unlikeTrack(trackId: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.delete(`/engagement/tracks/${trackId}/like`);
}

export async function repostTrack(trackId: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.post(`/engagement/tracks/${trackId}/repost`);
}
export async function unrepostTrack(trackId: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.delete(`/engagement/tracks/${trackId}/repost`);
}
