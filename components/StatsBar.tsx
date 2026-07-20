"use client";

import { BookOpenCheck } from "lucide-react";

interface StatsBarProps {
  explored: number;
  total: number;
}

export function StatsBar({ explored, total }: StatsBarProps) {
  const pct = total > 0 ? Math.min(100, Math.round((explored / total) * 100)) : 0;

  return (
    <div className="mx-auto flex max-w-md items-center gap-3 px-4 text-sm text-foreground-muted">
      <BookOpenCheck className="h-4 w-4 shrink-0 text-accent-gold" />
      <span className="shrink-0">
        {explored} of {total} words explored
      </span>
      <div className="h-1.5 w-full overflow-hidden rounded-full bg-background-alt">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${pct}%`, backgroundImage: "var(--gradient-hero)" }}
        />
      </div>
    </div>
  );
}
