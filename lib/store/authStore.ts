import { create } from "zustand";
import { login as apiLogin, logout as apiLogout } from "../api/auth";
import { registerTokenSource } from "../api/client";
import type { UserInfo } from "../types";

/**
 * Auth state. Access token lives in memory only (Zustand). Refresh token is
 * persisted in localStorage so the user stays logged in across reloads.
 *
 * Trade-off documented in PLAN.md §H.1.
 */

const REFRESH_KEY = "soundcloud_refresh_token";

export interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  user: UserInfo | null;
  isHydrated: boolean;

  hydrate: () => void;
  login: (identifier: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setTokens: (access: string, refresh: string) => void;
  clear: () => void;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  refreshToken: null,
  user: null,
  isHydrated: false,

  hydrate() {
    if (typeof window === "undefined") return;
    const refresh = window.localStorage.getItem(REFRESH_KEY);
    set({ refreshToken: refresh, isHydrated: true });
  },

  async login(identifier, password) {
    const data = await apiLogin({ identifier, password });
    if (typeof window !== "undefined") {
      window.localStorage.setItem(REFRESH_KEY, data.refresh_token);
    }
    set({
      accessToken: data.access_token,
      refreshToken: data.refresh_token,
      user: data.user,
    });
  },

  async logout() {
    const refresh = get().refreshToken;
    try {
      if (refresh) await apiLogout(refresh);
    } catch {
      // Ignore — we're clearing local state anyway.
    }
    get().clear();
  },

  setTokens(access, refresh) {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(REFRESH_KEY, refresh);
    }
    set({ accessToken: access, refreshToken: refresh });
  },

  clear() {
    if (typeof window !== "undefined") {
      window.localStorage.removeItem(REFRESH_KEY);
    }
    set({ accessToken: null, refreshToken: null, user: null });
  },
}));

// Wire the API client's token source to the auth store.
registerTokenSource({
  getAccessToken: () => useAuthStore.getState().accessToken,
  getRefreshToken: () => useAuthStore.getState().refreshToken,
  setTokens: (a, r) => useAuthStore.getState().setTokens(a, r),
  clear: () => useAuthStore.getState().clear(),
});
