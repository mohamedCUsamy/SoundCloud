"use client";

import Link from "next/link";
import { useEffect } from "react";
import { useUploadStore } from "@/lib/store/uploadStore";
import { Icon } from "@/components/ui/Icon";
import { Logo } from "@/components/layout/Logo";

export default function UploadStep3() {
  const reset = useUploadStore((s) => s.reset);
  const title = useUploadStore((s) => s.title);

  useEffect(() => {
    const id = setTimeout(reset, 6000);
    return () => clearTimeout(id);
  }, [reset]);

  return (
    <div className="min-h-screen flex flex-col">
      <header className="flex justify-between items-center px-6 py-4 bg-surface z-50">
        <div className="flex items-center gap-2">
          <Logo />
          <span className="font-bold text-lg text-white tracking-tight">
            Upload
          </span>
        </div>
        <Link
          href="/"
          className="text-text-secondary hover:text-white"
          aria-label="Close"
        >
          <Icon
            name="close"
            size={24}
            className="bg-surface-container rounded-full p-1"
          />
        </Link>
      </header>

      <main className="flex-grow flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 mx-auto rounded-full bg-emerald-500 flex items-center justify-center mb-8">
            <Icon name="check" size={48} className="text-white" filled />
          </div>
          <h1 className="text-3xl font-bold text-white">Upload complete</h1>
          <p className="text-body-lg text-text-secondary mt-3">
            {title ? <strong className="text-white">{title}</strong> : "Your track"} is being
            processed and will be available shortly.
          </p>
          <div className="mt-10 flex justify-center gap-3">
            <Link
              href="/library"
              className="px-6 py-2.5 rounded-md border border-border text-white hover:bg-surface-container font-medium"
            >
              Go to library
            </Link>
            <Link
              href="/upload"
              className="px-6 py-2.5 rounded-md bg-primary text-white hover:bg-primary-container font-bold"
            >
              Upload another
            </Link>
          </div>
        </div>
      </main>

      <footer className="py-6 border-t border-border bg-surface">
        <nav className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-[11px] text-text-secondary font-medium uppercase tracking-wider">
          {["Legal", "Privacy", "Cookie Policy", "About us", "Feedback"].map(
            (link) => (
              <a key={link} href="#" className="hover:text-white">
                {link}
              </a>
            ),
          )}
        </nav>
      </footer>
    </div>
  );
}
