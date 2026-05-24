"use client";

import { useState } from "react";
import { follow, unfollow } from "@/lib/api/followers";
import { cn } from "@/lib/utils/cn";

interface FollowButtonProps {
  username: string;
  initiallyFollowing?: boolean;
  className?: string;
  size?: "sm" | "md";
}

export function FollowButton({
  username,
  initiallyFollowing = false,
  className,
  size = "md",
}: FollowButtonProps) {
  const [following, setFollowing] = useState(initiallyFollowing);
  const [busy, setBusy] = useState(false);

  async function toggle() {
    if (busy) return;
    setBusy(true);
    const next = !following;
    setFollowing(next);
    try {
      if (next) await follow(username);
      else await unfollow(username);
    } catch {
      setFollowing(!next);
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={toggle}
      disabled={busy}
      className={cn(
        "rounded font-semibold transition-colors disabled:opacity-50",
        size === "md" ? "h-10 px-4 text-label-lg" : "h-8 px-3 text-label-sm",
        following
          ? "bg-transparent border border-outline text-text-primary hover:border-text-primary"
          : "bg-primary text-on-primary hover:bg-primary-container",
        className,
      )}
    >
      {following ? "Following" : "Follow"}
    </button>
  );
}
