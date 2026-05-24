import Link from "next/link";
import { formatCount } from "@/lib/utils/format";
import { cn } from "@/lib/utils/cn";
import type { Album } from "@/lib/types";

export function AlbumCard({
  album,
  className,
}: {
  album: Album;
  className?: string;
}) {
  return (
    <Link
      href={`/album/${album.album_id}`}
      className={cn("flex flex-col gap-2 group", className)}
    >
      <div className="w-full aspect-square rounded overflow-hidden bg-surface-container-high">
        {album.cover_photo_url ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={album.cover_photo_url}
            alt=""
            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
          />
        ) : null}
      </div>
      <div className="min-w-0">
        <div className="truncate text-body-md font-semibold text-text-primary group-hover:underline">
          {album.title}
        </div>
        <div className="truncate text-label-sm text-text-secondary">
          {album.artist_name}
          {album.year ? ` · ${album.year}` : ""}
        </div>
        <div className="text-label-sm text-text-secondary mt-0.5">
          {album.track_count} tracks · {formatCount(album.like_count)} likes
        </div>
      </div>
    </Link>
  );
}
