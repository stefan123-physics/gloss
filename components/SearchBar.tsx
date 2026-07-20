"use client";

import { Search, X } from "lucide-react";
import { forwardRef } from "react";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  resultCount: number;
}

export const SearchBar = forwardRef<HTMLInputElement, SearchBarProps>(function SearchBar(
  { value, onChange, resultCount },
  ref
) {
  return (
    <div className="mx-auto w-full max-w-2xl px-4">
      <div className="card-surface flex items-center gap-3 rounded-full px-5 py-3 transition focus-within:ring-2 focus-within:ring-accent-gold/50">
        <Search className="h-5 w-5 shrink-0 text-accent-gold" strokeWidth={1.75} />
        <input
          ref={ref}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search a word or describe its meaning… e.g. “a beggar” or “sudden burst of anger”"
          className="w-full bg-transparent text-lg text-foreground placeholder:text-foreground-muted/70 focus:outline-none"
          aria-label="Search beautiful words"
        />
        {value && (
          <button
            type="button"
            onClick={() => onChange("")}
            aria-label="Clear search"
            className="shrink-0 rounded-full p-1 text-foreground-muted transition hover:text-accent-wine"
          >
            <X className="h-4 w-4" />
          </button>
        )}
        <kbd className="hidden shrink-0 rounded border border-card-border px-1.5 py-0.5 text-xs text-foreground-muted sm:inline-block">
          /
        </kbd>
      </div>
      {value && (
        <p className="mt-2 pl-2 text-sm text-foreground-muted">
          {resultCount === 0
            ? "No matches yet — try a different word or feeling."
            : `${resultCount} match${resultCount === 1 ? "" : "es"}`}
        </p>
      )}
    </div>
  );
});
