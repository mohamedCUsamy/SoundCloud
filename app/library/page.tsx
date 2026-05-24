import Link from "next/link";
import { getHistory, getLikedAlbums, getLikes } from "@/lib/api/library";
import { Icon } from "@/components/ui/Icon";

export const dynamic = "force-dynamic";

export default async function LibraryOverviewPage() {
  const [likes, albums, history] = await Promise.all([
    getLikes(),
    getLikedAlbums(),
    getHistory(),
  ]);

  return (
    <>
      <section className="mb-12">
        <h2 className="text-xl font-bold text-white mb-6 border-b border-border pb-2">
          Recently played
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {history.slice(0, 6).map((h) => (
            <Link
              key={h.history_id}
              href={`/track/${h.track.track_id}`}
              className="group cursor-pointer"
            >
              <div className="aspect-square bg-surface-bright relative overflow-hidden mb-2 rounded-sm">
                {h.track.cover_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={h.track.cover_image_url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                  <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                    <Icon name="play_arrow" size={24} filled className="text-white" />
                  </div>
                </div>
              </div>
              <div className="text-body-md font-medium text-white truncate">
                {h.track.title}
              </div>
              <div className="text-body-sm text-text-secondary truncate">
                Played recently
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mb-12">
        <div className="flex items-center justify-between mb-6 border-b border-border pb-2">
          <h2 className="text-xl font-bold text-white">Albums</h2>
          <Link
            href="/library/albums"
            className="text-body-md text-text-secondary hover:text-white"
          >
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {albums.slice(0, 6).map((a) => (
            <Link key={a.album_id} href={`/library/albums`} className="group">
              <div className="aspect-square bg-surface-bright relative overflow-hidden mb-2 rounded-sm">
                {a.cover_photo_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={a.cover_photo_url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="text-body-md font-medium text-white truncate">
                {a.title}
              </div>
              <div className="text-body-sm text-text-secondary truncate">
                {a.artist_name}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-6 border-b border-border pb-2">
          <h2 className="text-xl font-bold text-white">Likes</h2>
          <Link
            href="/library/likes"
            className="text-body-md text-text-secondary hover:text-white"
          >
            See all
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6">
          {likes.slice(0, 6).map((t) => (
            <Link key={t.track_id} href={`/track/${t.track_id}`} className="group">
              <div className="aspect-square bg-surface-bright relative overflow-hidden mb-2 rounded-sm">
                {t.cover_image_url && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={t.cover_image_url}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                )}
              </div>
              <div className="text-body-md font-medium text-white truncate flex items-center">
                {t.title}
                <Icon name="favorite" size={12} filled className="ml-1 text-primary" />
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
