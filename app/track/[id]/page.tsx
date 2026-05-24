import { notFound } from "next/navigation";
import Link from "next/link";
import { getTrack } from "@/lib/api/tracks";
import { getEngagement } from "@/lib/api/engagement";
import { findArtist, MOCK_COMMENTS, MOCK_FEED } from "@/lib/api/mock/tracks";
import { TrackHero } from "./TrackHero";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { FollowButton } from "@/components/user/FollowButton";
import { formatCount, formatDuration, formatRelative } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export default async function TrackPage({
  params,
}: {
  params: { id: string };
}) {
  let track;
  try {
    track = await getTrack(params.id);
  } catch {
    notFound();
  }
  const engagement = await getEngagement(track.track_id);
  const artist = findArtist(track.user_id);
  const related = MOCK_FEED.filter((t) => t.track_id !== track.track_id).slice(
    0,
    5,
  );

  return (
    <div className="max-w-container mx-auto pb-24">
      <TrackHero
        track={{
          ...track,
          cover_image_url: track.cover_image_url ?? null,
        }}
        artist={artist}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-margin-mobile md:px-margin-desktop py-6">
        {/* Left: comments + artist info */}
        <div className="lg:col-span-8">
          {/* Comment box */}
          <div className="flex items-center gap-4 mb-6">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-pink-400 to-orange-400 shrink-0" />
            <div className="flex-1 relative">
              <input
                type="text"
                placeholder="Write a comment"
                className="w-full bg-surface-container-low border border-border text-on-surface rounded h-10 px-4 text-body-md outline-none focus:border-text-secondary"
              />
              <button
                type="button"
                className="absolute right-3 top-2 text-text-secondary"
                aria-label="Send"
              >
                <Icon name="send" size={20} />
              </button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center justify-between border-b border-border pb-4 mb-6">
            <div className="flex items-center gap-2 flex-wrap">
              <ActionBtn
                icon="favorite"
                label={formatCount(engagement.like_count)}
                active={!!engagement.liked_by_me}
              />
              <ActionBtn
                icon="repeat"
                label={formatCount(engagement.repost_count)}
                active={!!engagement.reposted_by_me}
              />
              <ActionBtn icon="share" label="Share" />
              <ActionBtn icon="link" label="Copy Link" />
              <ActionBtn label="More" />
            </div>
            <div className="text-body-sm text-text-secondary flex items-center gap-1">
              <Icon name="visibility" size={14} />
              {formatCount(track.play_count)}
            </div>
          </div>

          {/* Artist card + comments */}
          <div className="flex gap-6">
            <div className="w-32 shrink-0 text-center">
              <div className="w-32 h-32 rounded-full overflow-hidden mb-3 border border-border">
                <Avatar
                  name={artist.display_name}
                  size={128}
                  className="!w-32 !h-32"
                />
              </div>
              <h3 className="font-medium text-body-md text-on-surface truncate">
                {artist.display_name}
              </h3>
              <div className="flex items-center justify-center gap-2 text-[10px] text-text-secondary mt-1">
                <span className="flex items-center gap-0.5">
                  <Icon name="group" size={12} />
                  {formatCount(artist.follower_count)}
                </span>
              </div>
              <FollowButton
                username={artist.username}
                size="sm"
                className="mt-3 w-full !bg-white !text-black !border-0"
              />
              <button className="mt-2 w-full text-body-sm text-text-secondary hover:text-white uppercase tracking-tighter">
                Report
              </button>
            </div>

            <div className="flex-1 min-w-0">
              <h4 className="text-text-secondary text-body-md mb-8 truncate">
                {track.title}
              </h4>

              <div className="border-b border-border pb-2 mb-4 flex items-center justify-between">
                <span className="text-text-secondary text-body-md">
                  {MOCK_COMMENTS.length} comments
                </span>
                <button className="text-body-sm text-text-secondary flex items-center gap-1">
                  Sorted by: Newest
                  <Icon name="expand_more" size={14} />
                </button>
              </div>

              <div className="space-y-8">
                {MOCK_COMMENTS.map((c) => (
                  <div key={c.comment_id} className="flex gap-3">
                    <Avatar name={c.username ?? "User"} size={40} />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-body-sm">
                        <span className="text-text-secondary">
                          @{c.username}
                        </span>
                        <span className="text-text-secondary">
                          at {formatDuration(c.timestamp_in_track ?? 0)} ·{" "}
                          {formatRelative(c.created_at)}
                        </span>
                      </div>
                      <p className="text-body-md mt-1 text-on-surface">
                        {c.content}
                      </p>
                      <button className="text-body-sm text-text-secondary mt-2 hover:text-white">
                        Reply
                      </button>
                    </div>
                    <button className="text-text-secondary hover:text-white">
                      <Icon name="favorite_border" size={16} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right sidebar */}
        <aside className="lg:col-span-4 space-y-8">
          <section>
            <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
              <h3 className="text-body-md font-semibold flex items-center gap-2 text-text-secondary">
                <Icon name="group" size={16} />
                <span>FANS</span>
              </h3>
            </div>
            <div className="flex gap-4 text-body-sm mb-4">
              <span className="text-white border-b-2 border-primary pb-1 cursor-pointer">
                Top
              </span>
              <span className="text-text-secondary cursor-pointer">First</span>
            </div>
            <p className="text-[10px] text-text-secondary mb-4 uppercase tracking-wider">
              Fans who have played this track the most:
            </p>
            <div className="space-y-3">
              {[
                { name: "Ahmed Floks", plays: 112 },
                { name: "Mahmoud Mooka", plays: 98 },
                { name: "Sara K.", plays: 74 },
              ].map((f, i) => (
                <div key={f.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-body-sm text-text-secondary w-4">
                      {i + 1}
                    </span>
                    <Avatar name={f.name} size={24} />
                    <span className="text-body-sm font-semibold text-on-surface">
                      {f.name}
                    </span>
                  </div>
                  <span className="text-[10px] text-text-secondary">
                    {f.plays} plays
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section>
            <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
              <h3 className="text-body-md font-semibold text-text-secondary">
                RELATED TRACKS
              </h3>
              <Link
                href="/"
                className="text-[10px] text-text-secondary hover:text-white"
              >
                View all
              </Link>
            </div>
            <div className="space-y-4">
              {related.map((r) => (
                <Link
                  key={r.track_id}
                  href={`/track/${r.track_id}`}
                  className="flex gap-3 group"
                >
                  <div className="w-16 h-16 rounded-sm overflow-hidden bg-surface-container-high shrink-0">
                    {r.cover_image_url && (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.cover_image_url}
                        alt=""
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-body-md font-semibold text-on-surface truncate group-hover:text-primary">
                      {r.title}
                    </div>
                    <div className="text-body-sm text-text-secondary truncate">
                      {r.artist.display_name}
                    </div>
                    <div className="text-[10px] text-text-secondary mt-0.5 flex items-center gap-3">
                      <span className="flex items-center gap-0.5">
                        <Icon name="play_arrow" size={11} />
                        {formatCount(r.play_count)}
                      </span>
                      <span className="flex items-center gap-0.5">
                        <Icon name="favorite" size={11} />
                        {formatCount(r.like_count)}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}

function ActionBtn({
  icon,
  label,
  active,
}: {
  icon?: string;
  label: string;
  active?: boolean;
}) {
  return (
    <button
      type="button"
      className={
        active
          ? "h-8 px-3 rounded border border-primary bg-primary/10 text-primary text-body-sm flex items-center gap-1"
          : "h-8 px-3 rounded border border-border text-on-surface text-body-sm flex items-center gap-1 hover:border-white"
      }
    >
      {icon && <Icon name={icon} size={16} filled={!!active} />}
      <span>{label}</span>
    </button>
  );
}
