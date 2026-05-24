import { apiClient } from "./client";
import { useMockApi } from "./config";
import type { UploadVisibility } from "../store/uploadStore";

export interface UploadResult {
  track_id: string;
}

export interface UploadPayload {
  file: File;
  title: string;
  description?: string;
  genre?: string;
  tags?: string[];
  coverImage?: File | null;
  visibility: UploadVisibility;
  onProgress?: (pct: number) => void;
}

export async function uploadTrack(payload: UploadPayload): Promise<UploadResult> {
  if (useMockApi()) {
    return new Promise((resolve) => {
      let pct = 0;
      const id = setInterval(() => {
        pct = Math.min(1, pct + 0.07);
        payload.onProgress?.(pct);
        if (pct >= 1) {
          clearInterval(id);
          resolve({ track_id: `trk_new_${Date.now()}` });
        }
      }, 120);
    });
  }

  const form = new FormData();
  form.append("file", payload.file);
  form.append("title", payload.title);
  if (payload.description) form.append("description", payload.description);
  if (payload.genre) form.append("genre", payload.genre);
  if (payload.tags) form.append("tags", JSON.stringify(payload.tags));
  form.append("visibility", payload.visibility);
  if (payload.coverImage) form.append("cover_image", payload.coverImage);

  // Note: real progress tracking requires XHR; fetch can't observe it.
  // Pretending we get 50% on submit and 100% on resolve for now.
  payload.onProgress?.(0.5);
  const data = await apiClient.post<UploadResult>("/tracks/upload", form);
  payload.onProgress?.(1);
  return data;
}
