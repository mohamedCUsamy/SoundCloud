import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicProfile } from "@/lib/api/users";
import {
  MOCK_ALBUMS,
  MOCK_ARTISTS,
  MOCK_FEED,
  MOCK_PLAYLISTS,
} from "@/lib/api/mock/tracks";
import { Avatar } from "@/components/ui/Avatar";
import { Icon } from "@/components/ui/Icon";
import { FollowButton } from "@/components/user/FollowButton";
import { ArtistTabs } from "./ArtistTabs";
import { formatCount } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

const TABS = [
  { key: "all", label: "All" },
  { key: "popular", label: "Popular tracks" },
  { key: "tracks", label: "Tracks" },
  { key: "albums", label: "Albums" },
  { key: "playlists", label: "Playlists" },
  { key: "reposts", label: "Reposts" },
];

export default async function ArtistPage({
  params,
  searchParams,
}: {
  params: { handle: string };
  searchParams: { tab?: string };
}) {
  let profile;
  try {
    profile = await getPublicProfile(params.handle);
  } catch {
    notFound();
  }
  const activeTab = TABS.some((t) => t.key === searchParams.tab)
    ? (searchParams.tab as string)
    : "all";

  const artist =
    MOCK_ARTISTS.find((a) => a.username === params.handle) ?? MOCK_ARTISTS[0];
  const tracksByArtist = MOCK_FEED.filter(
    (t) => t.artist.user_id === artist.user_id,
  );

  return (
    <div className="max-w-container mx-auto px-margin-mobile md:px-margin-desktop mt-6">
      {/* Banner */}
      <section
        className="relative h-64 w-full overflow-hidden rounded-sm"
        style={{ backgroundColor: "#e69882" }}
      >
        <div className="absolute inset-0 flex items-center px-8">
          <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-[#f5a087] bg-[#f5a087] flex items-center justify-center">
            <Avatar
              src={profile.profile_picture ?? undefined}
              name={profile.display_name}
              size={192}
              className="!w-48 !h-48"
            />
          </div>
          <div className="ml-8 space-y-2">
            <h1 className="text-3xl font-bold bg-black px-3 py-1 inline-block text-white">
              {profile.display_name}
            </h1>
            <div className="block">
              <p className="text-lg bg-black px-3 py-1 inline-block text-white/80">
                @{profile.username}
              </p>
            </div>
            {profile.location && (
              <div className="block">
                <span className="text-body-md bg-black px-3 py-1 inline-block text-white/80">
                  {profile.location}
                </span>
              </div>
            )}
          </div>
        </div>
        <button
          type="button"
          className="absolute top-6 right-6 bg-black text-white text-body-sm font-medium px-4 py-2 rounded flex items-center gap-1 hover:bg-black/80"
        >
          <Icon name="image" size={14} />
          Upload header image
        </button>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 pb-24">
        {/* Left: tabs + content */}
        <div className="lg:col-span-9">
          <ArtistTabs
            handle={profile.username}
            tabs={TABS}
            active={activeTab}
          />

          <div className="mt-6">
            {activeTab === "all" && <AllTab tracks={tracksByArtist} />}
            {activeTab === "popular" && <PopularTab tracks={tracksByArtist} />}
            {activeTab === "tracks" && <TracksTab tracks={tracksByArtist} />}
            {activeTab === "albums" && <AlbumsTab />}
            {activeTab === "playlists" && <PlaylistsTab />}
            {activeTab === "reposts" && <RepostsTab tracks={tracksByArtist} />}
          </div>
        </div>

        {/* Right sidebar */}
        <aside className="lg:col-span-3 space-y-8">
          <div className="flex gap-2">
            <button
              type="button"
              className="flex-1 bg-surface-bright hover:bg-surface-bright/80 text-white text-body-sm font-medium py-1.5 rounded flex items-center justify-center border border-white/10 gap-1"
            >
              <Icon name="share" size={12} />
              Share
            </button>
            <button
              type="button"
              className="flex-1 bg-surface-bright hover:bg-surface-bright/80 text-white text-body-sm font-medium py-1.5 rounded flex items-center justify-center border border-white/10 gap-1"
            >
              <Icon name="edit" size={12} />
              Edit
            </button>
          </div>

          <FollowButton
            username={profile.username}
            className="w-full"
          />

          {/* Stats */}
          <section className="border border-border rounded p-4">
            <h4 className="text-body-sm font-bold text-text-secondary uppercase tracking-wider mb-3">
              STATS
            </h4>
            <div className="grid grid-cols-3 gap-2 text-center">
              <Link
                href={`/artist/${profile.username}/followers`}
                className="hover:text-white"
              >
                <div className="text-headline-md text-white tabular-nums">
                  {formatCount(profile.follower_count)}
                </div>
                <div className="text-[10px] text-text-secondary uppercase tracking-wide">
                  Followers
                </div>
              </Link>
              <Link
                href={`/artist/${profile.username}/following`}
                className="hover:text-white"
              >
                <div className="text-headline-md text-white tabular-nums">
                  {formatCount(profile.following_count ?? 0)}
                </div>
                <div className="text-[10px] text-text-secondary uppercase tracking-wide">
                  Following
                </div>
              </Link>
              <Link
                href={`/artist/${profile.username}/likes`}
                className="hover:text-white"
              >
                <div className="text-headline-md text-white tabular-nums">
                  {formatCount(tracksByArtist.length * 12)}
                </div>
                <div className="text-[10px] text-text-secondary uppercase tracking-wide">
                  Likes
                </div>
              </Link>
            </div>
          </section>

          {/* Bio */}
          {profile.bio && (
            <section>
              <h4 className="text-body-sm font-bold text-text-secondary uppercase tracking-wider mb-3">
                BIO
              </h4>
              <p className="text-body-md text-on-surface whitespace-pre-line">
                {profile.bio}
              </p>
            </section>
          )}

          <footer className="pt-4 text-[11px] text-text-secondary leading-relaxed border-t border-border">
            <p>Joined {profile.account_type ?? "listener"} account.</p>
          </footer>
        </aside>
      </div>
    </div>
  );
}

function EmptyTab() {
  return (
    <div className="text-center py-24">
      <p className="text-xl text-white/80 mb-6">Seems a little quiet over here</p>
      <Link
        href="/upload"
        className="inline-flex bg-white text-black font-semibold text-body-md px-6 py-2.5 rounded shadow-sm hover:bg-white/90"
      >
        Upload now
      </Link>
    </div>
  );
}

function AllTab({ tracks }: { tracks: typeof MOCK_FEED }) {
  if (tracks.length === 0) return <EmptyTab />;
  return <TracksTab tracks={tracks} />;
}

function TracksTab({ tracks }: { tracks: typeof MOCK_FEED }) {
  if (tracks.length === 0) return <EmptyTab />;
  return (
    <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {tracks.map((t) => (
        <Link
          key={t.track_id}
          href={`/track/${t.track_id}`}
          className="group flex flex-col gap-2"
        >
          <div className="aspect-square relative rounded-sm overflow-hidden bg-surface-container-high">
            {t.cover_image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={t.cover_image_url}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
              <Icon name="play_circle" size={48} filled className="text-white" />
            </div>
          </div>
          <div>
            <div className="text-body-md font-semibold text-on-surface truncate group-hover:text-primary">
              {t.title}
            </div>
            <div className="text-body-sm text-text-secondary truncate">
              {formatCount(t.play_count)} plays
            </div>
          </div>
        </Link>
      ))}
    </div>
  );
}

function PopularTab({ tracks }: { tracks: typeof MOCK_FEED }) {
  if (tracks.length === 0) return <EmptyTab />;
  const sorted = [...tracks].sort((a, b) => b.play_count - a.play_count);
  return (
    <div className="flex flex-col">
      {sorted.map((t, i) => (
        <Link
          key={t.track_id}
          href={`/track/${t.track_id}`}
          className="flex items-center gap-4 py-3 border-b border-border hover:bg-surface-container-low px-2 -mx-2 rounded"
        >
          <span className="text-text-secondary text-body-md w-6 text-right tabular-nums">
            {i + 1}
          </span>
          <div className="w-12 h-12 rounded-sm overflow-hidden bg-surface-container-high shrink-0">
            {t.cover_image_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={t.cover_image_url}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <span className="flex-1 text-on-surface text-body-md truncate">
            {t.title}
          </span>
          <span className="text-body-sm text-text-secondary tabular-nums w-16 text-right">
            {formatCount(t.play_count)}
          </span>
        </Link>
      ))}
    </div>
  );
}

function AlbumsTab() {
  return (
    <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {MOCK_ALBUMS.map((a) => (
        <Link
          key={a.album_id}
          href={`/library/albums`}
          className="group flex flex-col gap-2"
        >
          <div className="aspect-square rounded-sm overflow-hidden bg-surface-container-high">
            {a.cover_photo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={a.cover_photo_url}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="text-body-md font-semibold text-on-surface truncate group-hover:text-primary">
            {a.title}
          </div>
          <div className="text-body-sm text-text-secondary">
            {a.track_count} tracks
          </div>
        </Link>
      ))}
    </div>
  );
}

function PlaylistsTab() {
  return (
    <div className="grid gap-4 grid-cols-2 sm:grid-cols-3 lg:grid-cols-4">
      {MOCK_PLAYLISTS.map((p) => (
        <div key={p.playlist_id} className="group flex flex-col gap-2">
          <div className="aspect-square rounded-sm overflow-hidden bg-surface-container-high">
            {p.cover_photo_url && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={p.cover_photo_url}
                alt=""
                className="w-full h-full object-cover"
              />
            )}
          </div>
          <div className="text-body-md font-semibold text-on-surface truncate">
            {p.name}
          </div>
          <div className="text-body-sm text-text-secondary">Playlist</div>
        </div>
      ))}
    </div>
  );
}

function RepostsTab({ tracks }: { tracks: typeof MOCK_FEED }) {
  const reposts = tracks.filter((t) => t.is_reposted);
  if (reposts.length === 0) return <EmptyTab />;
  return <TracksTab tracks={reposts} />;
}
