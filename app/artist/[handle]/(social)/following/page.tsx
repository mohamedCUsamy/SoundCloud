import { listFollowing } from "@/lib/api/followers";
import { UserRow } from "@/components/user/UserRow";

export const dynamic = "force-dynamic";

export default async function FollowingPage({
  params,
}: {
  params: { handle: string };
}) {
  const following = await listFollowing(params.handle);
  return (
    <div>
      {following.map((u) => (
        <UserRow key={u.user_id} user={u} mode="following" />
      ))}
      {following.length === 0 && (
        <p className="text-body-md text-text-secondary">Not following anyone yet.</p>
      )}
    </div>
  );
}
