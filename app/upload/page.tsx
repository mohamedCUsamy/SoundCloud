"use client";

import { useRouter } from "next/navigation";
import { FileDropzone } from "@/components/upload/FileDropzone";
import { useUploadStore } from "@/lib/store/uploadStore";
import { Icon } from "@/components/ui/Icon";

export default function UploadStep1() {
  const router = useRouter();
  const file = useUploadStore((s) => s.file);
  const setFile = useUploadStore((s) => s.setFile);

  function chooseFile(f: File) {
    setFile(f);
    router.push("/upload/info");
  }

  return (
    <main className="max-w-4xl mx-auto pt-12 px-margin-mobile md:px-margin-desktop">
      {/* Usage stats bar */}
      <section className="bg-surface-elevated rounded-lg p-4 mb-12 flex items-center justify-between">
        <div className="flex items-center gap-4 text-body-md font-medium">
          <div className="flex items-center gap-2 text-text-secondary">
            <Icon name="cloud_upload" size={16} />
            <span>0% of uploads used</span>
          </div>
          <div className="h-1 w-32 bg-surface-bright rounded-full overflow-hidden">
            <div className="bg-text-secondary h-full w-0" />
          </div>
          <span className="text-text-secondary">0 of 120 minutes</span>
        </div>
        <button className="bg-white text-black px-4 py-1.5 rounded-md text-body-md font-bold hover:bg-zinc-200">
          Get unlimited uploads
        </button>
      </section>

      {/* Heading */}
      <h1 className="text-3xl font-bold text-white mb-4">
        Upload your audio files.
      </h1>
      <p className="text-text-secondary text-body-md mb-10">
        For best quality, use WAV, FLAC, AIFF, or ALAC. The maximum file size is
        200 MB.{" "}
        <a href="#" className="text-link-blue hover:underline">
          Learn more.
        </a>
      </p>

      {/* Dropzone */}
      {file ? (
        <div className="rounded-lg border border-border bg-surface-elevated p-6 flex items-center gap-4 mb-8">
          <Icon name="audio_file" size={32} className="text-text-secondary" />
          <div className="flex-1 min-w-0">
            <div className="text-body-md text-white truncate">{file.name}</div>
            <div className="text-body-sm text-text-secondary">
              {(file.size / (1024 * 1024)).toFixed(1)} MB · {file.type || "audio"}
            </div>
          </div>
          <button
            onClick={() => setFile(null)}
            className="text-text-secondary hover:text-white px-3 py-1.5 rounded border border-border"
          >
            Remove
          </button>
          <button
            onClick={() => router.push("/upload/info")}
            className="bg-white text-black px-6 py-2 rounded-md font-bold hover:bg-zinc-200"
          >
            Continue
          </button>
        </div>
      ) : (
        <FileDropzone onFile={chooseFile} />
      )}

      {/* Record section */}
      <section className="mt-8 mb-20">
        <div className="bg-surface-elevated border border-border rounded-lg p-6 flex items-center justify-between cursor-pointer hover:bg-surface-container">
          <div className="flex items-center gap-4">
            <Icon name="mic" size={24} className="text-text-secondary" />
            <div>
              <h3 className="font-bold text-white">Or record with a microphone</h3>
              <p className="text-text-secondary text-body-md">
                Upload recorded voice memos, updates, news, or intros to new releases.
              </p>
            </div>
          </div>
          <Icon name="chevron_right" size={24} className="text-text-secondary" />
        </div>
      </section>

      <footer className="py-8 border-t border-border">
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] text-text-secondary font-medium uppercase tracking-wider">
          {["Legal", "Privacy", "Cookie Policy", "Cookie Manager", "Imprint", "About us", "Copyright", "Feedback"].map(
            (link, i, arr) => (
              <span key={link} className="contents">
                <a href="#" className="hover:text-white">{link}</a>
                {i < arr.length - 1 && <span>-</span>}
              </span>
            ),
          )}
        </nav>
      </footer>
    </main>
  );
}
