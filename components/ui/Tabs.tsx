"use client";

import Link from "next/link";
import { cn } from "@/lib/utils/cn";

export interface TabItem {
  key: string;
  label: string;
  href?: string;
}

interface TabsProps {
  items: TabItem[];
  /** Currently selected key. */
  active: string;
  /** When provided, tabs are buttons and onChange is called. Otherwise they're links via `href`. */
  onChange?: (key: string) => void;
  className?: string;
  style?: "underline" | "pill";
}

export function Tabs({
  items,
  active,
  onChange,
  className,
  style = "underline",
}: TabsProps) {
  return (
    <div
      className={cn(
        "flex items-center gap-1",
        style === "underline" && "border-b border-outline-variant",
        className,
      )}
      role="tablist"
    >
      {items.map((it) => {
        const isActive = it.key === active;
        const base =
          style === "underline"
            ? cn(
                "px-4 h-10 inline-flex items-center text-label-lg uppercase tracking-wide -mb-px border-b-2",
                isActive
                  ? "border-primary text-text-primary"
                  : "border-transparent text-text-secondary hover:text-text-primary",
              )
            : cn(
                "px-4 h-9 inline-flex items-center text-label-lg rounded-full",
                isActive
                  ? "bg-primary text-on-primary"
                  : "bg-surface-container text-text-secondary hover:text-text-primary",
              );

        if (onChange) {
          return (
            <button
              key={it.key}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={base}
              onClick={() => onChange(it.key)}
            >
              {it.label}
            </button>
          );
        }
        return (
          <Link
            key={it.key}
            href={it.href ?? "#"}
            role="tab"
            aria-selected={isActive}
            className={base}
          >
            {it.label}
          </Link>
        );
      })}
    </div>
  );
}
