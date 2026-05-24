import Link from "next/link";
import { getLikedAlbums } from "@/lib/api/library";
import { Icon } from "@/components/ui/Icon";
import { formatCount } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

export default async function LibraryAlbumsPage() {
  const albums = await getLikedAlbums();
  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl text-white font-normal">
          Albums you&apos;ve liked
        </h1>
        <input
          type="search"
          placeholder="Filter"
          className="bg-surface-bright border-none text-body-sm px-3 py-1.5 w-48 rounded outline-none text-white placeholder:text-text-secondary"
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {albums.map((a) => (
          <Link key={a.album_id} href="#" className="group flex flex-col gap-2">
            <div className="relative aspect-square bg-surface-bright overflow-hidden rounded-sm">
              {a.cover_photo_url && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={a.cover_photo_url}
                  alt=""
                  className="w-full h-full object-cover shadow-lg group-hover:scale-105 transition-transform"
                />
              )}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                  <Icon name="play_arrow" size={24} filled className="text-white" />
                </div>
              </div>
            </div>
            <div>
              <div className="text-body-md font-medium text-white truncate">
                {a.title}
              </div>
              <div className="text-body-sm text-text-secondary truncate">
                {a.artist_name}
                {a.year ? ` · ${a.year}` : ""}
              </div>
              <div className="text-body-sm text-text-secondary mt-0.5">
                {a.track_count} tracks · {formatCount(a.like_count)} likes
              </div>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
