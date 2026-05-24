"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useUploadStore,
  type UploadVisibility,
} from "@/lib/store/uploadStore";
import { uploadInfoSchema } from "@/lib/utils/validators";
import { uploadTrack } from "@/lib/api/upload";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/layout/Logo";

const VISIBILITY: {
  key: UploadVisibility;
  label: string;
  hint: string;
  icon: string;
}[] = [
  { key: "public", label: "Public", hint: "Anyone can access and listen.", icon: "public" },
  {
    key: "unlisted",
    label: "Unlisted",
    hint: "Anyone with the link can listen.",
    icon: "link",
  },
  {
    key: "private",
    label: "Private",
    hint: "Only you can access this track.",
    icon: "lock",
  },
];

export default function UploadStep2() {
  const router = useRouter();
  const file = useUploadStore((s) => s.file);
  const title = useUploadStore((s) => s.title);
  const description = useUploadStore((s) => s.description);
  const genre = useUploadStore((s) => s.genre);
  const tags = useUploadStore((s) => s.tags);
  const visibility = useUploadStore((s) => s.visibility);
  const uploadProgress = useUploadStore((s) => s.uploadProgress);
  const setField = useUploadStore((s) => s.setField);
  const setUploadProgress = useUploadStore((s) => s.setUploadProgress);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!file) router.replace("/upload");
    else if (!title) setField("title", file.name.replace(/\.[^.]+$/, ""));
  }, [file, title, router, setField]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) return;
    const parsed = uploadInfoSchema.safeParse({
      title,
      description,
      genre,
      tags,
      visibility,
    });
    if (!parsed.success) {
      const errs: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        errs[issue.path[0] as string] = issue.message;
      }
      setErrors(errs);
      return;
    }
    setErrors({});
    setSubmitting(true);
    try {
      await uploadTrack({
        file,
        title,
        description,
        genre,
        tags,
        visibility,
        onProgress: (p) => setUploadProgress(p),
      });
      router.push("/upload/success");
    } catch (err) {
      setErrors({ form: err instanceof Error ? err.message : "Upload failed." });
      setSubmitting(false);
    }
  }

  if (!file) return null;
  const pct = Math.round(uploadProgress * 100);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Fixed header with upload progress */}
      <header className="fixed top-0 left-0 right-0 h-16 bg-surface border-b border-border flex items-center justify-between px-6 z-50">
        <div className="flex items-center gap-4">
          <Logo />
          <h1 className="text-lg font-bold text-white">Track info</h1>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-3">
            <span className="text-body-md text-text-secondary">{file.name}</span>
            <div className="w-32 h-1 bg-surface-bright rounded-full overflow-hidden">
              <div
                className="h-full bg-emerald-400 transition-all"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="text-body-sm text-text-secondary">
              {submitting ? `Uploading ${pct}%` : "Ready"}
            </span>
          </div>
          <button
            type="button"
            onClick={() => router.push("/upload")}
            className="p-2 hover:bg-surface-container rounded-full text-text-secondary"
            aria-label="Close"
          >
            <Icon name="close" size={24} />
          </button>
        </div>
      </header>

      <form
        onSubmit={handleSubmit}
        className="flex-grow pt-24 pb-32 px-margin-mobile md:px-12 lg:px-24 max-w-6xl mx-auto w-full"
      >
        <div className="flex flex-col md:flex-row gap-12">
          {/* Artwork */}
          <section className="shrink-0">
            <div className="w-full md:w-[340px] aspect-square border-2 border-dashed border-border flex flex-col items-center justify-center bg-surface-elevated cursor-pointer hover:bg-surface-container transition-colors group">
              <div className="mb-4 opacity-50 group-hover:opacity-100">
                <Icon name="image" size={64} className="text-text-secondary" />
              </div>
              <p className="font-semibold text-body-md text-on-surface">
                Add new artwork
              </p>
            </div>
          </section>

          {/* Form */}
          <section className="flex-grow space-y-8">
            <FormField
              label="Track title"
              required
              error={errors.title}
            >
              <input
                type="text"
                value={title}
                onChange={(e) => setField("title", e.target.value)}
                className="bg-transparent border-b border-border focus:border-primary w-full pb-1 text-lg outline-none text-white"
              />
            </FormField>

            <FormField label="Genre" error={errors.genre}>
              <input
                type="text"
                value={genre}
                onChange={(e) => setField("genre", e.target.value)}
                placeholder="Add or search for genre"
                className="bg-transparent border-b border-border focus:border-primary w-full pb-1 text-body-md outline-none text-white placeholder:text-text-secondary"
              />
            </FormField>

            <FormField label="Tags" error={errors.tags}>
              <input
                type="text"
                value={tags.join(", ")}
                onChange={(e) =>
                  setField(
                    "tags",
                    e.target.value
                      .split(",")
                      .map((t) => t.trim())
                      .filter(Boolean),
                  )
                }
                placeholder="Add styles, moods, tempo."
                className="bg-transparent border-b border-border focus:border-primary w-full pb-1 text-body-md outline-none text-white placeholder:text-text-secondary"
              />
            </FormField>

            <FormField label="Description" error={errors.description}>
              <textarea
                value={description}
                onChange={(e) => setField("description", e.target.value)}
                rows={4}
                placeholder="Tracks with descriptions tend to get more plays and engagements."
                className="bg-transparent border-b border-border focus:border-primary w-full pb-1 text-body-md outline-none text-white placeholder:text-text-secondary resize-y"
              />
            </FormField>

            {/* Privacy */}
            <div className="bg-surface-elevated rounded-lg p-4 border border-border space-y-4">
              {VISIBILITY.map((v, i) => {
                const active = visibility === v.key;
                return (
                  <button
                    key={v.key}
                    type="button"
                    onClick={() => setField("visibility", v.key)}
                    className={`w-full flex items-center justify-between text-left ${
                      i > 0 ? "border-t border-border pt-4" : ""
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <Icon
                        name={v.icon}
                        size={20}
                        className={active ? "text-emerald-400 mt-1" : "text-text-secondary mt-1"}
                      />
                      <div>
                        <p className="font-bold text-body-md text-white">{v.label}</p>
                        <p className="text-body-sm text-text-secondary">
                          {v.hint}
                        </p>
                      </div>
                    </div>
                    {active && (
                      <Icon name="check" size={20} className="text-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>

            {errors.form && (
              <div className="rounded bg-error/10 border border-error/40 text-error px-3 py-2 text-body-md">
                {errors.form}
              </div>
            )}
          </section>
        </div>

        {/* Footer actions */}
        <footer className="fixed bottom-0 left-0 right-0 h-20 bg-surface border-t border-border flex items-center justify-between px-6 z-50">
          <button
            type="button"
            onClick={() => router.push("/upload")}
            className="text-body-md text-text-secondary hover:text-white"
            disabled={submitting}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={submitting}
            className="bg-primary text-white px-8 py-2.5 rounded-md font-bold hover:bg-primary-container disabled:opacity-60"
          >
            {submitting ? `Uploading ${pct}%…` : "Save"}
          </button>
        </footer>
      </form>
    </div>
  );
}

function FormField({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-1">
        <label className="text-body-sm text-text-secondary uppercase font-bold tracking-wider">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      </div>
      {children}
      {error && <p className="text-body-sm text-error">{error}</p>}
    </div>
  );
}
