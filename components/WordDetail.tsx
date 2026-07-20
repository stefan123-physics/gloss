"use client";

import { useEffect, useRef } from "react";
import { Check, Copy, Heart, Volume2, VolumeX, X } from "lucide-react";
import type { WordEntry } from "@/lib/words";
import { CATEGORIES } from "@/lib/words";
import { useSpeechMode } from "@/components/SpeechProvider";
import { useState } from "react";

interface WordDetailProps {
  entry: WordEntry | null;
  onClose: () => void;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
}

export function WordDetail({ entry, onClose, isFavorite, onToggleFavorite }: WordDetailProps) {
  const { speak, stop, speaking, speakingId, supported } = useSpeechMode();
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (entry) closeButtonRef.current?.focus();
  }, [entry]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    if (entry) {
      document.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [entry, onClose]);

  if (!entry) return null;

  const isSpeakingThis = speaking && speakingId === entry.id;
  const fullSpeech = `${entry.word}. ${entry.friendly} For example: ${entry.example}`;

  function handleCopy() {
    if (!entry) return;
    const text = `${entry.word} — ${entry.friendly}`;
    navigator.clipboard?.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="word-detail-title"
      onClick={onClose}
    >
      <div
        className="card-surface animate-fade-in-up relative max-h-[85vh] w-full max-w-lg overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close"
          className="absolute right-4 top-4 rounded-full p-2 text-foreground-muted transition hover:bg-background-alt hover:text-accent-wine"
        >
          <X className="h-5 w-5" />
        </button>

        <p className="pr-10 text-sm italic text-foreground-muted">
          {entry.pronunciation} &middot; {entry.partOfSpeech}
        </p>
        <h2
          id="word-detail-title"
          className="mt-1 font-[family-name:var(--font-playfair)] text-4xl font-bold text-gradient sm:text-5xl"
        >
          {entry.word}
          {entry.variants && entry.variants.length > 0 && (
            <span className="ml-2 text-lg font-normal text-foreground-muted">
              ({entry.variants.join(", ")})
            </span>
          )}
        </h2>

        <div className="mt-5 space-y-4">
          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-accent-gold">
              In plain words
            </h3>
            <p className="mt-1 text-lg leading-relaxed text-foreground">{entry.friendly}</p>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-accent-gold">
              Dictionary definition
            </h3>
            <p className="mt-1 text-base leading-relaxed text-foreground-muted">
              {entry.definition}
            </p>
          </section>

          <section>
            <h3 className="text-xs font-semibold uppercase tracking-wide text-accent-gold">
              Used in a sentence
            </h3>
            <p className="mt-1 border-l-2 border-accent-gold/50 pl-3 text-base italic leading-relaxed text-foreground-muted">
              &ldquo;{entry.example}&rdquo;
            </p>
          </section>

          <div className="flex flex-wrap gap-2 pt-1">
            {entry.tags.map((tag) => {
              const label = CATEGORIES.find((c) => c.id === tag)?.label ?? tag;
              return (
                <span
                  key={tag}
                  className="rounded-full border border-card-border bg-background-alt px-3 py-1 text-xs text-foreground-muted"
                >
                  {label}
                </span>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-card-border pt-5">
          <button
            type="button"
            onClick={() => (isSpeakingThis ? stop() : speak(entry.id, fullSpeech))}
            disabled={!supported}
            className="flex items-center gap-2 rounded-full bg-accent-gold px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:brightness-110 disabled:opacity-40"
          >
            {isSpeakingThis ? (
              <>
                <VolumeX className="h-4 w-4" /> Stop
              </>
            ) : (
              <>
                <Volume2 className="h-4 w-4" /> Read aloud
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onToggleFavorite(entry.id)}
            aria-pressed={isFavorite}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
              isFavorite
                ? "border-accent-wine bg-accent-wine text-white"
                : "border-card-border bg-card text-foreground-muted hover:text-accent-wine"
            }`}
          >
            <Heart className="h-4 w-4" fill={isFavorite ? "currentColor" : "none"} />
            {isFavorite ? "Saved" : "Save"}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="flex items-center gap-2 rounded-full border border-card-border bg-card px-4 py-2 text-sm font-medium text-foreground-muted transition hover:text-accent-gold"
          >
            {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
            {copied ? "Copied" : "Copy"}
          </button>
        </div>
      </div>
    </div>
  );
}
