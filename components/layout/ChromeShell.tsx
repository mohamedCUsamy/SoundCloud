"use client";

import { usePathname } from "next/navigation";
import { Header } from "./Header";
import { GlobalPlayer } from "@/components/player/GlobalPlayer";

const NO_CHROME = ["/login"];

export function ChromeShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const bare = NO_CHROME.some((p) => pathname === p || pathname.startsWith(p + "/"));

  if (bare) {
    return <main className="min-h-screen">{children}</main>;
  }

  return (
    <>
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 pb-player-h">{children}</main>
      </div>
      <GlobalPlayer />
    </>
  );
}
