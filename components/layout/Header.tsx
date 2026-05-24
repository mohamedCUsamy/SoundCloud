"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect, useRef } from "react";
import { Logo } from "./Logo";
import { Icon } from "@/components/ui/Icon";
import { Avatar } from "@/components/ui/Avatar";
import { useAuthStore } from "@/lib/store/authStore";
import { cn } from "@/lib/utils/cn";

const NAV = [
  { label: "Home", href: "/" },
  { label: "Feed", href: "/feed" },
  { label: "Library", href: "/library" },
];

export function Header() {
  const pathname = usePathname() ?? "/";
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);

  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClick(e: MouseEvent) {
      if (!menuRef.current?.contains(e.target as Node)) setMenuOpen(false);
    }
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  return (
    <header
      className="sticky top-0 z-40 h-12 flex items-center px-4 md:px-margin-desktop border-b border-border"
      style={{ backgroundColor: "var(--header-bg)" }}
    >
      <Link href="/" className="flex items-center mr-6 shrink-0">
        <Logo />
      </Link>

      <nav className="hidden md:flex h-full items-center gap-6 mr-6">
        {NAV.map((n) => {
          const active =
            n.href === "/"
              ? pathname === "/"
              : pathname === n.href || pathname.startsWith(n.href + "/");
          return (
            <Link
              key={n.href}
              href={n.href}
              className={cn(
                "h-full flex items-center text-label-bold font-semibold",
                active
                  ? "text-primary border-b-2 border-primary"
                  : "text-on-surface hover:text-primary",
              )}
            >
              {n.label}
            </Link>
          );
        })}
      </nav>

      <div className="relative flex-1 max-w-[400px]">
        <input
          type="search"
          placeholder="Search"
          className="w-full bg-surface-container-high border-none rounded h-7 px-3 pr-8 text-body-md text-on-surface placeholder:text-text-secondary focus:ring-1 focus:ring-primary outline-none"
        />
        <Icon
          name="search"
          size={18}
          className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
        />
      </div>

      <div className="ml-auto flex items-center gap-4 md:gap-6 pl-4">
        <Link
          href="/upload"
          className="hidden lg:inline text-primary text-label-bold font-semibold hover:brightness-110"
        >
          Try Artist Pro
        </Link>
        <Link
          href="/artist/me"
          className="hidden md:inline text-on-surface text-label-bold font-semibold hover:text-white"
        >
          For Artists
        </Link>
        <Link
          href="/upload"
          className="hidden md:inline text-on-surface text-label-bold font-semibold hover:text-white"
        >
          Upload
        </Link>

        <div className="flex items-center gap-3 md:border-l md:border-border md:pl-4">
          <div ref={menuRef} className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              aria-haspopup="menu"
              aria-expanded={menuOpen}
              className="block w-7 h-7 rounded-full overflow-hidden border border-border hover:opacity-80"
            >
              <Avatar
                name={user?.display_name ?? "Account"}
                size={28}
                className="!w-7 !h-7"
              />
            </button>
            {menuOpen && (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-48 bg-surface-container-high border border-border rounded-md py-2 shadow-xl z-50"
              >
                <Link
                  href="/artist/me"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-body-md text-on-surface hover:bg-white/5"
                >
                  Profile
                </Link>
                <Link
                  href="/library"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-body-md text-on-surface hover:bg-white/5"
                >
                  Library
                </Link>
                <Link
                  href="/upload"
                  onClick={() => setMenuOpen(false)}
                  className="block px-4 py-2 text-body-md text-on-surface hover:bg-white/5"
                >
                  Upload
                </Link>
                <div className="my-1 h-px bg-border" />
                <button
                  type="button"
                  onClick={async () => {
                    await logout();
                    setMenuOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-body-md text-on-surface hover:bg-white/5"
                >
                  Log out
                </button>
              </div>
            )}
          </div>
          <button
            type="button"
            className="text-on-surface hover:text-white"
            aria-label="Notifications"
          >
            <Icon name="notifications" size={22} />
          </button>
          <button
            type="button"
            className="text-on-surface hover:text-white hidden md:inline"
            aria-label="Messages"
          >
            <Icon name="mail" size={22} />
          </button>
          <button
            type="button"
            className="text-on-surface hover:text-white hidden md:inline"
            aria-label="More"
          >
            <Icon name="more_horiz" size={22} />
          </button>
        </div>
      </div>
    </header>
  );
}
