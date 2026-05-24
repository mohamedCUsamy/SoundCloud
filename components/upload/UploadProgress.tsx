interface UploadProgressProps {
  progress: number; // 0..1
  label?: string;
}

export function UploadProgress({ progress, label }: UploadProgressProps) {
  const pct = Math.round(progress * 100);
  return (
    <div className="w-full">
      <div className="flex justify-between mb-1.5">
        <span className="text-label-lg text-text-primary">
          {label ?? "Uploading"}
        </span>
        <span className="text-label-lg text-text-primary tabular-nums">{pct}%</span>
      </div>
      <div className="h-2 bg-waveform-inactive rounded-full overflow-hidden">
        <div
          className="h-full bg-primary transition-all"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
