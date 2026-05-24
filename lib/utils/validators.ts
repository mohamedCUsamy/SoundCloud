import { z } from "zod";

export const loginSchema = z.object({
  identifier: z
    .string()
    .min(1, "Email or username is required")
    .max(254, "Too long"),
  password: z.string().min(8, "Password must be at least 8 characters"),
});

export type LoginInput = z.infer<typeof loginSchema>;

export const ACCEPTED_AUDIO_MIME = [
  "audio/mpeg",
  "audio/mp3",
  "audio/wav",
  "audio/x-wav",
  "audio/flac",
  "audio/aac",
  "audio/ogg",
];

export const MAX_AUDIO_SIZE_BYTES = 200 * 1024 * 1024; // 200 MB
export const MAX_COVER_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateAudioFile(file: File): string | null {
  if (!ACCEPTED_AUDIO_MIME.includes(file.type)) {
    return "Unsupported audio format. Use MP3, WAV, FLAC, AAC, or OGG.";
  }
  if (file.size > MAX_AUDIO_SIZE_BYTES) {
    return "File is too large. Maximum 200 MB.";
  }
  return null;
}

export const uploadInfoSchema = z.object({
  title: z.string().min(1, "Title is required").max(100, "Title too long"),
  description: z.string().max(5000, "Description too long").optional(),
  genre: z.string().max(50).optional(),
  tags: z
    .array(z.string().min(1).max(30))
    .max(10, "Maximum 10 tags")
    .optional(),
  visibility: z.enum(["public", "private", "unlisted"]),
});

export type UploadInfoInput = z.infer<typeof uploadInfoSchema>;
