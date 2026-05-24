import type {
  Album,
  AlbumDetail,
  FeedTrackItem,
  HistoryItem,
  PlaybackData,
  Playlist,
  PlaylistDetail,
  Track,
} from "../../types";

const NOW = "2026-05-20T12:00:00Z";

const C1 = "https://i1.sndcdn.com/artworks-z1sraRhIbwMQFkzL-VOlKFw-t200x200.jpg";
const C2 = "https://i1.sndcdn.com/artworks-zjchwWu70oa5663I-LzpouA-t200x200.jpg";
const C3 = "https://i1.sndcdn.com/artworks-wh0M0ONL87zX67Qk-Vfkwmg-t200x200.jpg";
const COVERS = [C1, C2, C3];

/** Deterministic pseudo-waveform of N peaks in [0,1]. */
export function fakePeaks(n: number, seed = 1): number[] {
  const peaks: number[] = [];
  let s = seed || 1;
  for (let i = 0; i < n; i++) {
    s = (s * 9301 + 49297) % 233280;
    const noise = s / 233280;
    const env = 0.45 + 0.45 * Math.sin((i / n) * Math.PI * 4);
    peaks.push(Math.min(1, Math.max(0.05, env * (0.5 + noise * 0.7))));
  }
  return peaks;
}

const ARTISTS = [
  {
    user_id: "usr_alpha",
    username: "alpha_artist",
    display_name: "Alpha Wave",
    is_premium: true,
    billing_cycle: "yearly" as const,
    profile_picture: null,
    follower_count: 18204,
  },
  {
    user_id: "usr_beta",
    username: "beta_artist",
    display_name: "Beta Echo",
    is_premium: false,
    billing_cycle: null,
    profile_picture: null,
    follower_count: 5421,
  },
  {
    user_id: "usr_gamma",
    username: "gamma_artist",
    display_name: "Gamma Brass",
    is_premium: true,
    billing_cycle: "monthly" as const,
    profile_picture: null,
    follower_count: 92010,
  },
  {
    user_id: "usr_delta",
    username: "delta_keys",
    display_name: "Delta Keys",
    is_premium: false,
    billing_cycle: null,
    profile_picture: null,
    follower_count: 2330,
  },
  {
    user_id: "usr_demo",
    username: "demo_user",
    display_name: "Demo User",
    is_premium: true,
    billing_cycle: "monthly" as const,
    profile_picture: null,
    follower_count: 1287,
  },
];

const TITLES = [
  "Midnight Pulse",
  "Echoes Underwater",
  "Brass & Buildings",
  "Neon District",
  "Slow Drift North",
  "Static Bloom",
  "Citylight Reverie",
  "Tape Saturator",
  "Lowend Therapy",
  "Glass Garden",
  "Holding Patterns",
  "Eastbound Pulse",
];

const GENRES = ["Electronic", "Ambient", "Hip-Hop", "Indie", "House", "Jazz"];

export const MOCK_TRACKS: Track[] = TITLES.map((title, i) => ({
  track_id: `trk_${String(i + 1).padStart(3, "0")}`,
  title,
  description: `${title} — track description placeholder.`,
  genre: GENRES[i % GENRES.length],
  tags: ["mood", GENRES[i % GENRES.length].toLowerCase()],
  release_date: `2026-0${(i % 9) + 1}-1${(i % 9) + 1}`,
  cover_image_url: COVERS[i % COVERS.length],
  stream_url: `/mock/audio/trk_${i + 1}.mp3`,
  user_id: ARTISTS[i % ARTISTS.length].user_id,
  visibility: "public",
  processing_status: "ready",
  play_count: 1200 + i * 4781,
  duration_seconds: 150 + (i * 17) % 200,
}));

export function findArtist(userId: string) {
  return ARTISTS.find((a) => a.user_id === userId) ?? ARTISTS[0];
}

export const MOCK_ARTISTS = ARTISTS;

export const MOCK_FEED: FeedTrackItem[] = MOCK_TRACKS.map((t, i) => {
  const a = findArtist(t.user_id);
  return {
    track_id: t.track_id,
    title: t.title,
    description: t.description,
    genre: t.genre,
    tags: t.tags,
    release_date: t.release_date,
    cover_image_url: t.cover_image_url,
    stream_url: t.stream_url,
    duration_seconds: t.duration_seconds,
    play_count: t.play_count,
    like_count: 200 + i * 311,
    repost_count: 12 + i * 7,
    comment_count: 4 + i * 3,
    is_liked: i % 3 === 0,
    is_reposted: i % 5 === 0,
    created_at: NOW,
    artist: a,
  };
});

export function mockPlayback(trackId: string): PlaybackData {
  const t = MOCK_TRACKS.find((x) => x.track_id === trackId) ?? MOCK_TRACKS[0];
  return {
    track_id: t.track_id,
    title: t.title,
    description: t.description,
    stream_url: t.stream_url,
    cover_image_url: t.cover_image_url,
    expires_in: 3600,
    content_type: "audio/mpeg",
    play_count: t.play_count,
    processing_status: t.processing_status,
    genre: t.genre,
    tags: t.tags,
    release_date: t.release_date,
    duration_seconds: t.duration_seconds,
    waveform: { sample_count: 200, peaks: fakePeaks(200, t.track_id.length * 7) },
  };
}

// ── Albums ────────────────────────────────────────────────────────────────

export const MOCK_ALBUMS: Album[] = [
  {
    album_id: "alb_001",
    title: "Night Sessions Vol. 1",
    year: 2025,
    artist_name: "Alpha Wave",
    cover_photo_url: C1,
    like_count: 4210,
    track_count: 8,
  },
  {
    album_id: "alb_002",
    title: "Underwater Tape",
    year: 2024,
    artist_name: "Beta Echo",
    cover_photo_url: C2,
    like_count: 1120,
    track_count: 6,
  },
  {
    album_id: "alb_003",
    title: "Brass City",
    year: 2026,
    artist_name: "Gamma Brass",
    cover_photo_url: C3,
    like_count: 18820,
    track_count: 11,
  },
  {
    album_id: "alb_004",
    title: "Keys & Glass",
    year: 2025,
    artist_name: "Delta Keys",
    cover_photo_url: C1,
    like_count: 642,
    track_count: 9,
  },
];

export const MOCK_ALBUM_DETAILS: Record<string, AlbumDetail> = Object.fromEntries(
  MOCK_ALBUMS.map((a) => [
    a.album_id,
    {
      ...a,
      tracks: MOCK_TRACKS.slice(0, a.track_count).map((t, i) => ({
        track_id: t.track_id,
        title: t.title,
        stream_url: t.stream_url,
        cover_image_url: a.cover_photo_url,
        duration_seconds: t.duration_seconds,
        play_count: t.play_count,
        position: i + 1,
      })),
    },
  ]),
);

// ── Playlists ─────────────────────────────────────────────────────────────

export const MOCK_PLAYLISTS: Playlist[] = [
  {
    playlist_id: "pl_001",
    user_id: "usr_demo",
    name: "Late Night Coding",
    description: "Beats for shipping at 2am.",
    cover_photo_url: C2,
  },
  {
    playlist_id: "pl_002",
    user_id: "usr_demo",
    name: "Workout Energy",
    description: "Higher BPMs.",
    cover_photo_url: C3,
  },
];

export const MOCK_PLAYLIST_DETAILS: Record<string, PlaylistDetail> = {
  pl_001: {
    ...MOCK_PLAYLISTS[0],
    tracks: MOCK_TRACKS.slice(0, 6).map((t) => ({
      track_id: t.track_id,
      user_id: t.user_id,
      title: t.title,
      description: t.description,
      genre: t.genre,
      tags: t.tags,
      release_date: t.release_date,
      stream_url: t.stream_url,
      cover_image_url: t.cover_image_url,
      visibility: t.visibility,
      play_count: t.play_count,
      duration_seconds: t.duration_seconds,
    })),
  },
  pl_002: {
    ...MOCK_PLAYLISTS[1],
    tracks: MOCK_TRACKS.slice(6).map((t) => ({
      track_id: t.track_id,
      user_id: t.user_id,
      title: t.title,
      description: t.description,
      genre: t.genre,
      tags: t.tags,
      release_date: t.release_date,
      stream_url: t.stream_url,
      cover_image_url: t.cover_image_url,
      visibility: t.visibility,
      play_count: t.play_count,
      duration_seconds: t.duration_seconds,
    })),
  },
};

// ── Listening History ─────────────────────────────────────────────────────

export const MOCK_HISTORY: HistoryItem[] = MOCK_TRACKS.slice(0, 8).map(
  (t, i) => ({
    history_id: `hist_${i}`,
    played_at: new Date(Date.now() - i * 3600_000 * 2).toISOString(),
    duration_listened_seconds: Math.max(40, (t.duration_seconds ?? 200) - i * 12),
    track: {
      track_id: t.track_id,
      title: t.title,
      description: t.description,
      cover_image_url: t.cover_image_url,
      stream_url: t.stream_url,
      duration_seconds: t.duration_seconds,
      play_count: t.play_count,
    },
  }),
);

// ── Followers / Following / Likes (lists) ─────────────────────────────────

export const MOCK_FOLLOWERS = ARTISTS.slice(0, 4).map((a, i) => ({
  user_id: a.user_id,
  username: a.username,
  display_name: a.display_name,
  is_premium: a.is_premium,
  billing_cycle: a.billing_cycle,
  profile_picture: a.profile_picture,
  followed_at: new Date(Date.now() - i * 86_400_000).toISOString(),
}));

export const MOCK_FOLLOWING = ARTISTS.slice(0, 3).map((a, i) => ({
  user_id: a.user_id,
  username: a.username,
  display_name: a.display_name,
  is_premium: a.is_premium,
  billing_cycle: a.billing_cycle,
  profile_picture: a.profile_picture,
  followed_at: new Date(Date.now() - (i + 1) * 86_400_000).toISOString(),
}));

export const MOCK_USER_LIKES: Track[] = MOCK_TRACKS.filter(
  (_, i) => i % 2 === 0,
);

// ── Comments ──────────────────────────────────────────────────────────────

export const MOCK_COMMENTS = [
  {
    comment_id: "c1",
    user_id: "usr_alpha",
    username: "alpha_artist",
    content: "This bridge is unreal.",
    timestamp_in_track: 42.5,
    parent_comment_id: null,
    created_at: NOW,
  },
  {
    comment_id: "c2",
    user_id: "usr_beta",
    username: "beta_artist",
    content: "Saved to drive-home playlist.",
    timestamp_in_track: 90,
    parent_comment_id: null,
    created_at: NOW,
  },
];
