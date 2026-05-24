/**
 * API configuration. Centralised here so both the real client and the mock
 * toggle read the same values.
 */

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000/api";

/**
 * Whether to use mock data instead of hitting the backend.
 *
 * Resolution order:
 *   1. Build-time env: NEXT_PUBLIC_USE_MOCK=true|false
 *   2. Runtime override via localStorage.USE_MOCK (dev only — stripped in prod)
 */
export function useMockApi(): boolean {
  const envFlag = process.env.NEXT_PUBLIC_USE_MOCK === "true";

  if (process.env.NODE_ENV !== "production" && typeof window !== "undefined") {
    const override = window.localStorage.getItem("USE_MOCK");
    if (override === "true") return true;
    if (override === "false") return false;
  }

  return envFlag;
}

export const REQUEST_TIMEOUT_MS = 15_000;
