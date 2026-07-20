"use client";

import { BookX } from "lucide-react";
import type { WordEntry } from "@/lib/words";
import { WordCard } from "@/components/WordCard";

interface WordGridProps {
  entries: WordEntry[];
  isFavorite: (id: string) => boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (entry: WordEntry) => void;
}

export function WordGrid({ entries, isFavorite, onToggleFavorite, onOpen }: WordGridProps) {
  if (entries.length === 0) {
    return (
      <div className="mx-auto flex max-w-md flex-col items-center gap-3 py-20 text-center text-foreground-muted">
        <BookX className="h-10 w-10 text-accent-gold" strokeWidth={1.5} />
        <p className="text-lg">No words match yet.</p>
        <p className="text-sm">Try a broader search, or clear the category filters.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl grid-cols-1 gap-4 px-4 sm:grid-cols-2 lg:grid-cols-3">
      {entries.map((entry) => (
        <WordCard
          key={entry.id}
          entry={entry}
          isFavorite={isFavorite(entry.id)}
          onToggleFavorite={onToggleFavorite}
          onOpen={onOpen}
        />
      ))}
    </div>
  );
}
