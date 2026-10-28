"use client";

import { Heart, Volume2 } from "lucide-react";
import type { WordEntry } from "@/lib/words";
import { useSpeechMode } from "@/components/SpeechProvider";
import { spokenGlance } from "@/lib/speech";

interface WordCardProps {
  entry: WordEntry;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (entry: WordEntry) => void;
}

export function WordCard({ entry, isFavorite, onToggleFavorite, onOpen }: WordCardProps) {
  const { speechModeOn, speak, speaking, speakingId } = useSpeechMode();
  const isSpeakingThis = speaking && speakingId === entry.id;

  function handleActivate() {
    if (speechModeOn) {
      speak(entry.id, spokenGlance(entry));
    } else {
      onOpen(entry);
    }
  }

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={handleActivate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleActivate();
        }
      }}
      className={`card-surface animate-fade-in-up group flex cursor-pointer flex-col gap-2 rounded-2xl p-5 text-left transition hover:-translate-y-0.5 hover:shadow-lg ${
        isSpeakingThis ? "ring-2 ring-accent-gold" : ""
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-foreground">
            {entry.word}
          </h3>
          <p className="text-xs italic text-foreground-muted">
            {entry.pronunciation} &middot; {entry.partOfSpeech}
          </p>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(entry.id);
          }}
          aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
          aria-pressed={isFavorite}
          className="shrink-0 rounded-full p-1.5 text-foreground-muted transition hover:scale-110 hover:text-accent-wine"
        >
          <Heart className="h-5 w-5" fill={isFavorite ? "currentColor" : "none"} />
        </button>
      </div>

      <p className="text-base leading-snug text-foreground-muted">{entry.friendly}</p>

      <div className="mt-auto flex items-center justify-between pt-2">
        <span className="text-sm text-accent-gold opacity-0 transition group-hover:opacity-100">
          {speechModeOn ? "Tap to hear it" : "Tap to read more"}
        </span>
        {isSpeakingThis && (
          <Volume2 className="h-4 w-4 animate-pulse text-accent-gold" aria-hidden="true" />
        )}
      </div>
    </div>
  );
}
