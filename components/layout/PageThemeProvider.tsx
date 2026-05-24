"use client";

import { usePathname } from "next/navigation";
import { resolveTheme, themeAttrs } from "@/lib/theme/variants";

/**
 * Reads the active route and applies the page theme's data-attributes to a
 * wrapper div. CSS variables defined in globals.css respond to these
 * attributes — components just read the vars.
 */
export function PageThemeProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname() ?? "/";
  const theme = resolveTheme(pathname);
  return <div {...themeAttrs(theme)}>{children}</div>;
}
