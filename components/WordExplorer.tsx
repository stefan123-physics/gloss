"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Header } from "@/components/Header";
import { SearchBar } from "@/components/SearchBar";
import { FilterBar } from "@/components/FilterBar";
import { WordOfTheDay } from "@/components/WordOfTheDay";
import { WordGrid } from "@/components/WordGrid";
import { WordDetail } from "@/components/WordDetail";
import { StatsBar } from "@/components/StatsBar";
import { Divider } from "@/components/Divider";
import { SpeechFAB } from "@/components/SpeechFAB";
import { useLocalStorageSet } from "@/hooks/useLocalStorageSet";
import { words, getWordOfTheDay, type WordEntry } from "@/lib/words";
import { createSearchIndex, smartSearch } from "@/lib/search";

export function WordExplorer() {
  const [query, setQuery] = useState("");
  const [activeTags, setActiveTags] = useState<string[]>([]);
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<WordEntry | null>(null);
  const searchRef = useRef<HTMLInputElement>(null);

  const favorites = useLocalStorageSet("beautiful-words:favorites");
  const explored = useLocalStorageSet("beautiful-words:explored");

  const wordOfTheDay = useMemo(() => getWordOfTheDay(), []);
  const fuse = useMemo(() => createSearchIndex(words), []);

  const baseResults = useMemo(() => {
    if (!query.trim()) return words;
    return smartSearch(fuse, query);
  }, [query, fuse]);

  const filteredResults = useMemo(() => {
    let result = baseResults;
    if (activeTags.length > 0) {
      result = result.filter((entry) => entry.tags.some((t) => activeTags.includes(t)));
    }
    if (showFavoritesOnly) {
      result = result.filter((entry) => favorites.has(entry.id));
    }
    return result;
  }, [baseResults, activeTags, showFavoritesOnly, favorites]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const isTyping = ["INPUT", "TEXTAREA"].includes(target.tagName);
      if (e.key === "/" && !isTyping) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  function openEntry(entry: WordEntry) {
    setSelectedEntry(entry);
    explored.add(entry.id);
  }

  function handleRandomWord() {
    const pool = filteredResults.length > 0 ? filteredResults : words;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    openEntry(pick);
  }

  function toggleTag(tag: string) {
    setActiveTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }

  return (
    <>
      <Header
        totalCount={words.length}
        favoritesCount={favorites.count}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesOnly={() => setShowFavoritesOnly((v) => !v)}
        onRandomWord={handleRandomWord}
      />

      <div className="flex flex-col gap-5 pb-10">
        <SearchBar ref={searchRef} value={query} onChange={setQuery} resultCount={filteredResults.length} />
        <FilterBar activeTags={activeTags} onToggleTag={toggleTag} onClear={() => setActiveTags([])} />
        <StatsBar explored={explored.count} total={words.length} />
      </div>

      {!query && activeTags.length === 0 && !showFavoritesOnly && (
        <>
          <WordOfTheDay entry={wordOfTheDay} onOpen={openEntry} />
          <Divider />
        </>
      )}

      <WordGrid
        entries={filteredResults}
        isFavorite={favorites.has}
        onToggleFavorite={favorites.toggle}
        onOpen={openEntry}
      />

      <WordDetail
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
        isFavorite={selectedEntry ? favorites.has(selectedEntry.id) : false}
        onToggleFavorite={favorites.toggle}
      />

      <SpeechFAB />
    </>
  );
}
