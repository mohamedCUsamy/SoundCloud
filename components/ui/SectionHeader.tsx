import Link from "next/link";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  more?: { href: string; label?: string };
}

export function SectionHeader({ title, subtitle, more }: SectionHeaderProps) {
  return (
    <div className="flex items-end justify-between mb-4">
      <div>
        <h2 className="text-headline-md text-text-primary uppercase tracking-tight">
          {title}
        </h2>
        {subtitle && (
          <p className="text-label-sm text-text-secondary mt-1">{subtitle}</p>
        )}
      </div>
      {more && (
        <Link
          href={more.href}
          className="text-label-lg text-text-secondary hover:text-text-primary uppercase"
        >
          {more.label ?? "See all"}
        </Link>
      )}
    </div>
  );
}
