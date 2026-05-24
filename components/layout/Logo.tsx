"use client";

/**
 * SoundCloud-style wordmark. Reads --logo-color from the active page theme.
 */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 48"
      className={className ?? "w-12 h-8"}
      style={{ fill: "var(--logo-color)" }}
      aria-label="soundstream"
    >
      <path d="M11 15h1v4h-1v-4zm2 1h1v3h-1v-3zm2 1h1v2h-1v-2zm-8-3h1v6h-1v-6zm-2 2h1v4h-1v-4zm-2 1h1v3h-1v-3zm-2 1h1v2h-1v-2zm16-7c-2.209 0-4 1.791-4 4v6h14c2.209 0 4-1.791 4-4s-1.791-4-4-4c-.218 0-.431.018-.639.051C26.068 11.456 24.234 10 22 10z" />
    </svg>
  );
}
