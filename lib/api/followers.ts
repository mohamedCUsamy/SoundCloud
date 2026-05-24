import { apiClient } from "./client";
import { useMockApi } from "./config";
import {
  MOCK_FOLLOWERS,
  MOCK_FOLLOWING,
  MOCK_USER_LIKES,
} from "./mock/tracks";
import type { FollowerItem, FollowingItem, Track } from "../types";

export async function listFollowers(username: string): Promise<FollowerItem[]> {
  if (useMockApi()) return MOCK_FOLLOWERS;
  return apiClient.get(`/followers/${username}/followers`);
}

export async function listFollowing(username: string): Promise<FollowingItem[]> {
  if (useMockApi()) return MOCK_FOLLOWING;
  return apiClient.get(`/followers/${username}/following`);
}

export async function listUserLikes(username: string): Promise<Track[]> {
  if (useMockApi()) return MOCK_USER_LIKES;
  return apiClient.get(`/users/${username}/likes`);
}

export async function follow(username: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.post(`/followers/${username}/follow`);
}

export async function unfollow(username: string): Promise<void> {
  if (useMockApi()) return;
  await apiClient.delete(`/followers/${username}/follow`);
}
