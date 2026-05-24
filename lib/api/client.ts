import { API_BASE_URL, REQUEST_TIMEOUT_MS } from "./config";
import type { ApiEnvelope } from "../types";

/**
 * Lazy access to the auth store. Imported lazily to break the circular import
 * (authStore → client → authStore).
 */
type TokenSource = {
  getAccessToken: () => string | null;
  getRefreshToken: () => string | null;
  setTokens: (access: string, refresh: string) => void;
  clear: () => void;
};

let tokenSource: TokenSource | null = null;
export function registerTokenSource(src: TokenSource) {
  tokenSource = src;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public body?: unknown,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

interface RequestOptions extends Omit<RequestInit, "body"> {
  body?: unknown;
  /** If true, do not attach Authorization header (used by /auth/login etc.). */
  anonymous?: boolean;
  /** If true, do not unwrap the envelope; return the raw response data. */
  raw?: boolean;
  /** Custom timeout in ms. */
  timeoutMs?: number;
}

let refreshPromise: Promise<boolean> | null = null;

async function attemptRefresh(): Promise<boolean> {
  if (!tokenSource) return false;
  const refreshToken = tokenSource.getRefreshToken();
  if (!refreshToken) return false;

  // De-dup concurrent refreshes.
  if (refreshPromise) return refreshPromise;

  refreshPromise = (async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/refresh`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh_token: refreshToken }),
      });
      if (!res.ok) return false;
      const json = (await res.json()) as ApiEnvelope<{
        access_token: string;
        refresh_token: string;
      }>;
      if (!json.success) return false;
      tokenSource!.setTokens(json.data.access_token, json.data.refresh_token);
      return true;
    } catch {
      return false;
    } finally {
      refreshPromise = null;
    }
  })();

  return refreshPromise;
}

async function rawRequest<T>(
  path: string,
  options: RequestOptions,
  isRetry = false,
): Promise<T> {
  const { body, anonymous, raw, timeoutMs, headers, ...rest } = options;

  const controller = new AbortController();
  const timeout = setTimeout(
    () => controller.abort(),
    timeoutMs ?? REQUEST_TIMEOUT_MS,
  );

  const finalHeaders: Record<string, string> = {
    Accept: "application/json",
    ...((headers as Record<string, string>) ?? {}),
  };
  if (body !== undefined && !(body instanceof FormData)) {
    finalHeaders["Content-Type"] = "application/json";
  }
  if (!anonymous && tokenSource) {
    const token = tokenSource.getAccessToken();
    if (token) finalHeaders["Authorization"] = `Bearer ${token}`;
  }

  let res: Response;
  try {
    res = await fetch(`${API_BASE_URL}${path}`, {
      ...rest,
      headers: finalHeaders,
      signal: controller.signal,
      body:
        body === undefined
          ? undefined
          : body instanceof FormData
            ? body
            : JSON.stringify(body),
    });
  } finally {
    clearTimeout(timeout);
  }

  if (res.status === 401 && !anonymous && !isRetry) {
    const refreshed = await attemptRefresh();
    if (refreshed) {
      return rawRequest<T>(path, options, true);
    }
    tokenSource?.clear();
    throw new ApiError(401, "Unauthorized");
  }

  const text = await res.text();
  const parsed = text ? (JSON.parse(text) as unknown) : undefined;

  if (!res.ok) {
    const message =
      (parsed as { message?: string } | undefined)?.message ??
      `Request failed: ${res.status}`;
    throw new ApiError(res.status, message, parsed);
  }

  if (raw) return parsed as T;

  // Backend uses { success, data } envelope everywhere.
  const env = parsed as ApiEnvelope<T>;
  if (env && typeof env === "object" && "success" in env) {
    if (!env.success) {
      throw new ApiError(res.status, env.message ?? "API returned success=false", env);
    }
    return env.data;
  }
  return parsed as T;
}

export const apiClient = {
  get: <T>(path: string, options: RequestOptions = {}) =>
    rawRequest<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    rawRequest<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    rawRequest<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options: RequestOptions = {}) =>
    rawRequest<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options: RequestOptions = {}) =>
    rawRequest<T>(path, { ...options, method: "DELETE" }),
};
