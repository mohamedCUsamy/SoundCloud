import { listFollowers } from "@/lib/api/followers";
import { UserRow } from "@/components/user/UserRow";

export const dynamic = "force-dynamic";

export default async function FollowersPage({
  params,
}: {
  params: { handle: string };
}) {
  const followers = await listFollowers(params.handle);
  return (
    <div>
      {followers.map((u) => (
        <UserRow key={u.user_id} user={u} mode="follower" />
      ))}
      {followers.length === 0 && (
        <p className="text-body-md text-text-secondary">No followers yet.</p>
      )}
    </div>
  );
}
