import Link from "next/link";
import { getHistory } from "@/lib/api/library";
import { Icon } from "@/components/ui/Icon";
import { formatCount, formatDuration, formatRelative } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export default async function LibraryHistoryPage() {
  const history = await getHistory();
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl text-white font-normal">
          Recently played ({history.length})
        </h1>
        <button className="text-body-md text-text-secondary hover:text-white flex items-center gap-1">
          <Icon name="delete_outline" size={16} />
          Clear history
        </button>
      </div>

      <div className="flex flex-col divide-y divide-border">
        {history.map((h) => (
          <Link
            key={h.history_id}
            href={`/track/${h.track.track_id}`}
            className="flex items-center gap-4 py-3 hover:bg-surface-container-low rounded group px-2 -mx-2"
          >
            <div className="w-12 h-12 rounded-sm bg-surface-bright overflow-hidden shrink-0 relative">
              {h.track.cover_image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={h.track.cover_image_url}
                  alt=""
                  className="w-full h-full object-cover"
                />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Icon name="play_arrow" size={20} filled className="text-white" />
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-body-md text-white truncate group-hover:text-primary">
                {h.track.title}
              </div>
              <div className="text-body-sm text-text-secondary">
                {formatRelative(h.played_at)} · listened{" "}
                {formatDuration(h.duration_listened_seconds ?? 0)}
              </div>
            </div>
            <span className="hidden md:inline text-body-sm text-text-secondary tabular-nums w-16 text-right">
              {formatCount(h.track.play_count)} plays
            </span>
            <span className="hidden md:inline text-body-sm text-text-secondary tabular-nums w-12 text-right">
              {formatDuration(h.track.duration_seconds)}
            </span>
          </Link>
        ))}
      </div>
    </>
  );
}
