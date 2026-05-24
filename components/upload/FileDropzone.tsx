"use client";

import { useRef, useState, type DragEvent } from "react";
import { validateAudioFile } from "@/lib/utils/validators";
import { cn } from "@/lib/utils/cn";

interface FileDropzoneProps {
  onFile: (f: File) => void;
}

export function FileDropzone({ onFile }: FileDropzoneProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [hover, setHover] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleFile(f: File) {
    const err = validateAudioFile(f);
    if (err) {
      setError(err);
      return;
    }
    setError(null);
    onFile(f);
  }

  function onDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setHover(false);
    const f = e.dataTransfer.files?.[0];
    if (f) handleFile(f);
  }

  return (
    <div
      onDragOver={(e) => {
        e.preventDefault();
        setHover(true);
      }}
      onDragLeave={() => setHover(false)}
      onDrop={onDrop}
      onClick={() => inputRef.current?.click()}
      className={cn(
        "border-2 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors",
        hover
          ? "border-primary bg-primary/5"
          : "border-outline-variant hover:border-outline bg-surface-container-low",
      )}
    >
      <input
        ref={inputRef}
        type="file"
        accept="audio/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleFile(f);
        }}
      />
      <div className="text-headline-md text-text-primary">
        Drop your audio file here
      </div>
      <div className="text-body-md text-text-secondary mt-2">
        or click to browse — MP3, WAV, FLAC, AAC, OGG · up to 200 MB
      </div>
      {error && (
        <div className="mt-4 text-label-lg text-error">{error}</div>
      )}
    </div>
  );
}
