"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils/cn";

const TABS = [
  { key: "overview", label: "Overview", href: "/library" },
  { key: "likes", label: "Likes", href: "/library/likes" },
  { key: "albums", label: "Albums", href: "/library/albums" },
  { key: "history", label: "History", href: "/library/history" },
];

export function LibraryTabs() {
  const pathname = usePathname() ?? "/library";
  return (
    <nav className="flex items-center gap-8 h-14 text-lg font-semibold overflow-x-auto hide-scrollbar">
      {TABS.map((t) => {
        const isActive = pathname === t.href;
        return (
          <Link
            key={t.key}
            href={t.href}
            className={cn(
              "h-full flex items-center whitespace-nowrap",
              isActive
                ? "text-white border-b-2 border-primary"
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
