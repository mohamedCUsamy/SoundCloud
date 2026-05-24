import { LibraryTabs } from "./LibraryTabs";

export default function LibraryLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div>
      {/* Library sub-nav */}
      <div className="bg-surface border-b border-border">
        <div className="max-w-container mx-auto px-margin-mobile md:px-8">
          <LibraryTabs />
        </div>
      </div>

      <main className="max-w-container mx-auto px-margin-mobile md:px-8 py-8 mb-24">
        {children}
      </main>
    </div>
  );
}
