import { listUserLikes } from "@/lib/api/followers";
import { TrackRow } from "@/components/track/TrackRow";

export const dynamic = "force-dynamic";

export default async function ArtistLikesPage({
  params,
}: {
  params: { handle: string };
}) {
  const likes = await listUserLikes(params.handle);
  return (
    <div>
      {likes.map((t, i) => (
        <TrackRow key={t.track_id} track={t} index={i + 1} />
      ))}
      {likes.length === 0 && (
        <p className="text-body-md text-text-secondary">No liked tracks yet.</p>
      )}
    </div>
  );
}
