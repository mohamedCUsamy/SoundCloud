import Link from "next/link";
import { getLikes } from "@/lib/api/library";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";

export default async function LibraryLikesPage() {
  const likes = await getLikes();
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl text-white font-normal">
          Hear the tracks you&apos;ve liked:
        </h1>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-body-md text-text-secondary">
            <span>View</span>
            <div className="flex bg-surface-bright p-0.5 rounded">
              <button className="bg-primary p-1.5 rounded-sm">
                <Icon name="grid_view" size={16} className="text-white" />
              </button>
              <button className="p-1.5 hover:bg-surface-container-highest rounded-sm">
                <Icon name="view_list" size={16} className="text-white" />
              </button>
            </div>
          </div>
          <input
            type="search"
            placeholder="Filter"
            className="bg-surface-bright border-none text-body-sm px-3 py-1.5 w-48 rounded outline-none text-white placeholder:text-text-secondary"
          />
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
        {likes.map((t) => (
          <Link
            key={t.track_id}
            href={`/track/${t.track_id}`}
            className="flex flex-col gap-2 group"
          >
            <div className="relative aspect-square bg-surface-bright overflow-hidden">
              {t.cover_image_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={t.cover_image_url}
                  alt=""
                  className="w-full h-full object-cover shadow-lg"
                />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="play_arrow" size={24} filled className="text-white" />
                </div>
              </div>
            </div>
            <div className="mt-1">
              <h3 className="text-body-md text-white truncate leading-tight flex items-center">
                {t.title}
                <Icon name="favorite" size={11} filled className="ml-1 text-primary" />
              </h3>
              <p className="text-body-sm text-text-secondary mt-0.5 truncate">
                {t.genre ?? "Music"}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
