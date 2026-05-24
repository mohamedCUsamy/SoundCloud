import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_FEED } from "./mock/tracks";
import type { FeedPage } from "../types";

export interface FeedQuery {
  cursor?: string | null;
  limit?: number;
}

export async function getFeed(query: FeedQuery = {}): Promise<FeedPage> {
  if (useMockApi()) {
    return {
      items: MOCK_FEED,
      next_cursor: null,
      has_more: false,
    };
  }
  const params = new URLSearchParams();
  if (query.cursor) params.set("cursor", query.cursor);
  if (query.limit) params.set("limit", String(query.limit));
  const qs = params.toString();
  return apiClient.get<FeedPage>(`/feed${qs ? `?${qs}` : ""}`);
}
