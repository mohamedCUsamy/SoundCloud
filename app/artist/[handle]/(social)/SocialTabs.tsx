"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const TABS = [
  { key: "followers", label: "Followers" },
  { key: "following", label: "Following" },
  { key: "likes", label: "Likes" },
] as const;

export function SocialTabs({ handle }: { handle: string }) {
  const pathname = usePathname() ?? "";
  const active = pathname.endsWith("/following")
    ? "following"
    : pathname.endsWith("/likes")
      ? "likes"
      : "followers";
  return (
    <nav className="flex gap-6 text-body-md font-semibold">
      {TABS.map((t) => {
        const isActive = t.key === active;
        return (
          <Link
            key={t.key}
            href={`/artist/${handle}/${t.key}`}
            className={cn(
              "pb-3",
              isActive
                ? "border-b-2 border-primary text-white"
                : "text-text-secondary hover:text-white",
            )}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
