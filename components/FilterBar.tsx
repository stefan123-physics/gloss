"use client";

import { CATEGORIES } from "@/lib/words";

interface FilterBarProps {
  activeTags: string[];
  onToggleTag: (tag: string) => void;
  onClear: () => void;
}

export function FilterBar({ activeTags, onToggleTag, onClear }: FilterBarProps) {
  return (
    <div className="mx-auto flex max-w-3xl flex-wrap items-center justify-center gap-2 px-4">
      <button
        type="button"
        onClick={onClear}
        className={`rounded-full border px-3 py-1.5 text-sm transition ${
          activeTags.length === 0
            ? "border-accent-gold bg-accent-gold text-white shadow-sm"
            : "border-card-border bg-card text-foreground-muted hover:text-accent-gold"
        }`}
      >
        All
      </button>
      {CATEGORIES.map((cat) => {
        const active = activeTags.includes(cat.id);
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => onToggleTag(cat.id)}
            aria-pressed={active}
            className={`rounded-full border px-3 py-1.5 text-sm transition ${
              active
                ? "border-accent-wine bg-accent-wine text-white shadow-sm"
                : "border-card-border bg-card text-foreground-muted hover:text-accent-wine"
            }`}
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
