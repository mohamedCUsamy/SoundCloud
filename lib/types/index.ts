/**
 * Domain types mirroring app/schemas/responses.py from the FastAPI backend.
 * Field names match the Pydantic schemas (snake_case) so payloads pass through
 * untouched.
 */

// ── Common ────────────────────────────────────────────────────────────────

export interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
}

// ── Auth ──────────────────────────────────────────────────────────────────

export interface UserInfo {
  user_id: string;
  username: string;
  display_name: string;
  account_type: string;
  is_premium: boolean;
  billing_cycle?: string | null;
}

export interface LoginData {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
  user: UserInfo;
}

export interface RefreshData {
  access_token: string;
  refresh_token: string;
  token_type: string;
  expires_in: number;
}

// ── User Profile ──────────────────────────────────────────────────────────

export interface UserProfile {
  user_id: string;
  email: string;
  username: string;
  display_name: string;
  account_type: string;
  is_verified: boolean;
  is_suspended: boolean;
  bio?: string | null;
  location?: string | null;
  is_premium: boolean;
  billing_cycle?: string | null;
  is_private: boolean;
  profile_picture?: string | null;
  cover_photo?: string | null;
  follower_count: number;
  following_count: number;
  track_count: number;
  created_at?: string | null;
}

export interface PublicUserProfile {
  user_id: string;
  username: string;
  display_name: string;
  account_type?: string | null;
  bio?: string | null;
  location?: string | null;
  is_premium?: boolean | null;
  billing_cycle?: string | null;
  profile_picture?: string | null;
  cover_photo?: string | null;
  follower_count: number;
  following_count?: number | null;
  track_count?: number | null;
  is_private?: boolean | null;
}

// ── Tracks ────────────────────────────────────────────────────────────────

export interface Track {
  track_id: string;
  title: string;
  description?: string | null;
  genre?: string | null;
  tags?: unknown[] | null;
  release_date?: string | null;
  cover_image_url?: string | null;
  stream_url: string;
  user_id: string;
  visibility: string;
  processing_status: string;
  play_count: number;
  duration_seconds?: number | null;
}

export interface Waveform {
  track_id: string;
  duration_seconds?: number | null;
  sample_count: number;
  peaks: number[];
}

export interface PlaybackData {
  track_id: string;
  title: string;
  description?: string | null;
  stream_url: string;
  cover_image_url?: string | null;
  expires_in?: number | null;
  content_type: string;
  play_count: number;
  processing_status: string;
  genre?: string | null;
  tags?: unknown[] | null;
  release_date?: string | null;
  duration_seconds?: number | null;
  waveform: { sample_count: number; peaks: number[] };
}

// ── Albums ────────────────────────────────────────────────────────────────

export interface Album {
  album_id: string;
  title: string;
  year?: number | null;
  artist_name: string;
  cover_photo_url?: string | null;
  like_count: number;
  track_count: number;
}

export interface AlbumTrack {
  track_id: string;
  title: string;
  stream_url: string;
  cover_image_url?: string | null;
  duration_seconds?: number | null;
  play_count: number;
  position: number;
}

export interface AlbumDetail extends Album {
  tracks: AlbumTrack[];
}

// ── Playlists ─────────────────────────────────────────────────────────────

export interface Playlist {
  playlist_id: string;
  user_id: string;
  name: string;
  description?: string | null;
  cover_photo_url?: string | null;
}

export interface PlaylistTrack {
  track_id: string;
  user_id: string;
  title: string;
  description?: string | null;
  genre?: string | null;
  tags?: unknown | null;
  release_date?: unknown | null;
  stream_url: string;
  cover_image_url?: string | null;
  visibility: string;
  play_count?: number | null;
  duration_seconds?: number | null;
}

export interface PlaylistDetail extends Playlist {
  tracks: PlaylistTrack[];
}

// ── Followers / Social ────────────────────────────────────────────────────

export interface FollowerItem {
  user_id: string;
  username: string;
  display_name: string;
  is_premium?: boolean;
  billing_cycle?: string | null;
  profile_picture?: string | null;
  followed_at?: string | null;
}

export type FollowingItem = FollowerItem;

// ── Feed ──────────────────────────────────────────────────────────────────

export interface FeedArtist {
  user_id: string;
  username: string;
  display_name: string;
  is_premium?: boolean;
  billing_cycle?: string | null;
  profile_picture?: string | null;
  follower_count: number;
}

export interface FeedTrackItem {
  track_id: string;
  title: string;
  description?: string | null;
  genre?: string | null;
  tags?: unknown[] | null;
  release_date?: string | null;
  cover_image_url?: string | null;
  stream_url: string;
  duration_seconds?: number | null;
  play_count: number;
  like_count: number;
  repost_count: number;
  comment_count: number;
  is_liked: boolean;
  is_reposted: boolean;
  created_at?: string | null;
  artist: FeedArtist;
}

export interface FeedPage {
  items: FeedTrackItem[];
  next_cursor?: string | null;
  has_more: boolean;
}

// ── Engagement ────────────────────────────────────────────────────────────

export interface TrackEngagementSummary {
  track_id: string;
  like_count: number;
  comment_count: number;
  repost_count: number;
  liked_by_me?: boolean | null;
  reposted_by_me?: boolean | null;
}

// ── Listening History ─────────────────────────────────────────────────────

export interface HistoryTrack {
  track_id: string;
  title: string;
  description?: string | null;
  cover_image_url?: string | null;
  stream_url: string;
  duration_seconds?: number | null;
  play_count: number;
}

export interface HistoryItem {
  history_id: string;
  played_at?: string | null;
  duration_listened_seconds?: number | null;
  track: HistoryTrack;
}
