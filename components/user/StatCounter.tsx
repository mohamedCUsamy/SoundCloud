import Link from "next/link";
import { formatCount } from "@/lib/utils/format";

interface StatCounterProps {
  label: string;
  count: number;
  href?: string;
}

export function StatCounter({ label, count, href }: StatCounterProps) {
  const inner = (
    <span className="flex flex-col">
      <span className="text-headline-md text-text-primary tabular-nums">
        {formatCount(count)}
      </span>
      <span className="text-label-sm text-text-secondary uppercase tracking-wide">
        {label}
      </span>
    </span>
  );
  if (href) {
    return (
      <Link href={href} className="hover:text-text-primary">
        {inner}
      </Link>
    );
  }
  return inner;
}
