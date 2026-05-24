/**
 * Page-scoped theme variants. The page root sets `data-*` attrs (via
 * PageThemeProvider) which flip CSS vars defined in globals.css.
 */

export type LogoColor = "white" | "orange";
export type HeaderBg = "dark" | "dark-secondary"; // both solid; never translucent
export type PlayerBg = "default" | "lighter";

export interface PageTheme {
  logo: LogoColor;
  header: HeaderBg;
  player: PlayerBg;
}

export const defaultTheme: PageTheme = {
  logo: "white",
  header: "dark",
  player: "default",
};

/**
 * Per-page theme overrides. Matched by exact pathname, then prefix.
 * Maps directly to what each Stitch screen uses.
 */
export const pageThemes: Record<string, Partial<PageTheme>> = {
  // Home/Track/Upload use the dark (#111) header
  "/": { header: "dark", logo: "white" },
  "/track": { header: "dark", logo: "orange", player: "lighter" },
  "/upload": { header: "dark", logo: "white" },

  // Library / social pages use the dark-secondary (#333) header
  "/library": { header: "dark-secondary", logo: "white" },
  "/artist": { header: "dark-secondary", logo: "white" },
};

export function themeAttrs(theme: PageTheme) {
  return {
    "data-logo": theme.logo,
    "data-header": theme.header,
    "data-player": theme.player,
  };
}

export function resolveTheme(pathname: string): PageTheme {
  const exact = pageThemes[pathname];
  if (exact) return { ...defaultTheme, ...exact };
  for (const prefix of Object.keys(pageThemes)) {
    if (pathname === prefix || pathname.startsWith(prefix + "/")) {
      return { ...defaultTheme, ...pageThemes[prefix] };
    }
  }
  return defaultTheme;
}
