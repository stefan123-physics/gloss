"use client";

import { Sparkles } from "lucide-react";
import type { WordEntry } from "@/lib/words";

interface WordOfTheDayProps {
  entry: WordEntry;
  onOpen: (entry: WordEntry) => void;
}

export function WordOfTheDay({ entry, onOpen }: WordOfTheDayProps) {
  return (
    <div className="mx-auto max-w-3xl px-4">
      <button
        type="button"
        onClick={() => onOpen(entry)}
        className="group relative w-full overflow-hidden rounded-3xl p-[1.5px] text-left shadow-lg transition hover:shadow-xl"
        style={{ backgroundImage: "var(--gradient-frame)" }}
      >
        <div className="rounded-[calc(1.5rem-1.5px)] px-6 py-5 sm:px-8 sm:py-6" style={{ background: "var(--gradient-card)" }}>
          <div className="flex items-center gap-2 text-sm font-medium text-accent-gold">
            <Sparkles className="h-4 w-4" />
            Word of the Day
          </div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 className="font-[family-name:var(--font-playfair)] text-3xl font-bold text-foreground sm:text-4xl">
              {entry.word}
            </h2>
            <span className="text-sm italic text-foreground-muted">
              {entry.pronunciation}
            </span>
          </div>
          <p className="mt-2 max-w-xl text-base text-foreground-muted sm:text-lg">
            {entry.friendly}
          </p>
          <span className="mt-3 inline-block text-sm text-accent-gold underline-offset-4 group-hover:underline">
            Read the full entry &rarr;
          </span>
        </div>
      </button>
    </div>
  );
}
