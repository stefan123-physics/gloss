"use client";

import { BookHeart, Heart, Shuffle } from "lucide-react";
import { GooglePlayBadge } from "@/components/GooglePlayBadge";
import { ThemeToggle } from "@/components/ThemeToggle";

interface HeaderProps {
  totalCount: number;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesOnly: () => void;
  onRandomWord: () => void;
}

export function Header({
  totalCount,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavoritesOnly,
  onRandomWord,
}: HeaderProps) {
  return (
    <header className="relative">
      <div className="mx-auto flex max-w-5xl flex-col items-center gap-3 px-4 pt-10 pb-6 text-center sm:pt-14">
        <div className="flex items-center gap-2 text-accent-gold">
          <BookHeart className="h-6 w-6" strokeWidth={1.5} />
          <span
            className="font-[family-name:var(--font-tangerine)] text-3xl leading-none sm:text-4xl"
          >
            a lexicon of lovely language
          </span>
        </div>
        <h1 className="font-[family-name:var(--font-playfair)] text-4xl font-extrabold tracking-tight text-gradient sm:text-6xl">
          Beautiful Words
        </h1>
        <p className="max-w-xl text-lg text-foreground-muted sm:text-xl">
          {totalCount}{" "}
          rare, rich words &mdash; explained the way a friend would explain them, not a dictionary.
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onToggleFavoritesOnly}
            aria-pressed={showFavoritesOnly}
            className={`flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition ${
              showFavoritesOnly
                ? "border-accent-wine bg-accent-wine text-white shadow-sm"
                : "border-card-border bg-card text-foreground-muted hover:text-accent-wine"
            }`}
          >
            <Heart
              className="h-4 w-4"
              fill={showFavoritesOnly ? "currentColor" : "none"}
            />
            {favoritesCount > 0 ? `Favorites (${favoritesCount})` : "Favorites"}
          </button>

          <button
            type="button"
            onClick={onRandomWord}
            className="flex items-center gap-2 rounded-full border border-card-border bg-card px-4 py-2 text-sm font-medium text-foreground-muted transition hover:text-accent-gold"
          >
            <Shuffle className="h-4 w-4" />
            Surprise me
          </button>

          <ThemeToggle />
        </div>

        <GooglePlayBadge />
      </div>
    </header>
  );
}
