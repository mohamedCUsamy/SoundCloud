import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_USER_PROFILE } from "./mock/mock-user";
import type { PublicUserProfile, UserProfile } from "../types";

export async function getMe(): Promise<UserProfile> {
  if (useMockApi()) return MOCK_USER_PROFILE;
  return apiClient.get<UserProfile>("/users/me");
}

export async function getPublicProfile(
  username: string,
): Promise<PublicUserProfile> {
  if (useMockApi()) {
    return {
      user_id: MOCK_USER_PROFILE.user_id,
      username,
      display_name: MOCK_USER_PROFILE.display_name,
      account_type: MOCK_USER_PROFILE.account_type,
      bio: MOCK_USER_PROFILE.bio,
      location: MOCK_USER_PROFILE.location,
      is_premium: MOCK_USER_PROFILE.is_premium,
      billing_cycle: MOCK_USER_PROFILE.billing_cycle,
      profile_picture: MOCK_USER_PROFILE.profile_picture,
      cover_photo: MOCK_USER_PROFILE.cover_photo,
      follower_count: MOCK_USER_PROFILE.follower_count,
      following_count: MOCK_USER_PROFILE.following_count,
      track_count: MOCK_USER_PROFILE.track_count,
      is_private: MOCK_USER_PROFILE.is_private,
    };
  }
  return apiClient.get<PublicUserProfile>(`/users/${username}`);
}
