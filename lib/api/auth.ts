import { apiClient } from "./client";
import { useMockApi } from "./config";
import { MOCK_CREDENTIALS, MOCK_LOGIN } from "./mock/mock-user";
import type { LoginData } from "../types";

export interface LoginPayload {
  identifier: string;
  password: string;
}

export async function login(payload: LoginPayload): Promise<LoginData> {
  if (useMockApi()) {
    // Mock accepts any credentials; we just record the canonical demo user.
    await delay(150);
    if (
      payload.identifier !== MOCK_CREDENTIALS.email &&
      payload.identifier !== "demo_user"
    ) {
      // Still succeed but warn in dev.
      if (process.env.NODE_ENV !== "production") {
        console.info("[mock] login: any credentials accepted in mock mode");
      }
    }
    return MOCK_LOGIN;
  }
  return apiClient.post<LoginData>("/auth/login", payload, { anonymous: true });
}

export async function logout(refreshToken: string): Promise<void> {
  if (useMockApi()) {
    await delay(50);
    return;
  }
  await apiClient.post("/auth/logout", { refresh_token: refreshToken });
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}
