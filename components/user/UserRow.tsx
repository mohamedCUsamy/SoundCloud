import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { FollowButton } from "./FollowButton";
import type { FollowerItem } from "@/lib/types";

interface UserRowProps {
  user: FollowerItem;
  /** Changes the CTA. follower: "Follow back" / following: "Following" / like: subtle "View" */
  mode?: "follower" | "following" | "like";
}

export function UserRow({ user, mode = "follower" }: UserRowProps) {
  return (
    <div className="flex items-center gap-4 py-3 border-b border-outline-variant">
      <Avatar src={user.profile_picture} name={user.display_name} size={48} />
      <div className="flex-1 min-w-0">
        <Link
          href={`/artist/${user.username}`}
          className="text-body-md text-text-primary hover:underline truncate block"
        >
          {user.display_name}
        </Link>
        <span className="text-label-sm text-text-secondary">@{user.username}</span>
      </div>
      {mode === "like" ? (
        <Link
          href={`/artist/${user.username}`}
          className="h-9 px-4 inline-flex items-center rounded text-label-lg text-text-primary border border-outline hover:border-text-primary"
        >
          View
        </Link>
      ) : (
        <FollowButton
          username={user.username}
          initiallyFollowing={mode === "following"}
          size="sm"
        />
      )}
    </div>
  );
}
