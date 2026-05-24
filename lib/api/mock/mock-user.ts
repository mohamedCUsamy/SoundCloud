import type { LoginData, UserProfile } from "../../types";

export const MOCK_CREDENTIALS = {
  email: "demo@soundclone.dev",
  password: "Demo1234",
};

export const MOCK_USER_PROFILE: UserProfile = {
  user_id: "00000000-0000-4000-a000-000000000001",
  email: "demo@soundclone.dev",
  username: "demo_user",
  display_name: "Demo User",
  account_type: "creator",
  is_verified: true,
  is_suspended: false,
  bio: "Just here for the vibes.",
  location: "Cairo, EG",
  is_premium: true,
  billing_cycle: "monthly",
  is_private: false,
  profile_picture: null,
  cover_photo: null,
  follower_count: 1287,
  following_count: 342,
  track_count: 18,
  created_at: "2024-06-12T09:30:00Z",
};

export const MOCK_LOGIN: LoginData = {
  access_token: "mock.access.token",
  refresh_token: "mock.refresh.token",
  token_type: "bearer",
  expires_in: 1800,
  user: {
    user_id: MOCK_USER_PROFILE.user_id,
    username: MOCK_USER_PROFILE.username,
    display_name: MOCK_USER_PROFILE.display_name,
    account_type: MOCK_USER_PROFILE.account_type,
    is_premium: MOCK_USER_PROFILE.is_premium,
    billing_cycle: MOCK_USER_PROFILE.billing_cycle,
  },
};
