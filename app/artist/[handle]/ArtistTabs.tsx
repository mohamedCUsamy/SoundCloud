"use client";

import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export function ArtistTabs({
  handle,
  tabs,
  active,
}: {
  handle: string;
  tabs: { key: string; label: string }[];
  active: string;
}) {
  return (
    <nav
      role="tablist"
      className="flex items-center border-b border-white/10 text-body-md font-medium text-text-secondary"
    >
      {tabs.map((t) => {
        const isActive = t.key === active;
        return (
          <Link
            key={t.key}
            href={`/artist/${handle}?tab=${t.key}`}
            role="tab"
            aria-selected={isActive}
            className={cn(
              "px-4 py-2 hover:text-white",
              isActive && "text-primary border-b-2 border-primary",
            )}
          >
            {t.label}
          </Link>
        );
      })}
    </nav>
  );
}
