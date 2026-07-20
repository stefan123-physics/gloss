import Fuse, { type IFuseOptions } from "fuse.js";
import type { WordEntry } from "@/lib/words";

const searchOptions: IFuseOptions<WordEntry> = {
  keys: [
    { name: "word", weight: 0.35 },
    { name: "variants", weight: 0.15 },
    { name: "friendly", weight: 0.25 },
    { name: "definition", weight: 0.2 },
    { name: "example", weight: 0.05 },
    { name: "tags", weight: 0.05 },
  ],
  threshold: 0.32,
  ignoreLocation: true,
  minMatchCharLength: 2,
  includeScore: true,
};

const STOPWORDS = new Set([
  "a",
  "an",
  "the",
  "is",
  "are",
  "of",
  "to",
  "for",
  "and",
  "or",
  "in",
  "on",
  "with",
  "that",
  "who",
  "someone",
  "something",
  "very",
  "really",
  "too",
  "so",
  "be",
  "it",
  "at",
  "as",
  "when",
  "what",
  "word",
  "words",
  "means",
  "meaning",
  "like",
]);

export function createSearchIndex(words: WordEntry[]) {
  return new Fuse(words, searchOptions);
}

/**
 * Runs the raw query as a single phrase (rewards exact/near-exact phrase
 * matches) and again as individual significant words (rewards descriptive,
 * multi-word queries like "talks too much"), then merges by how many terms
 * matched and how well.
 */
export function smartSearch(fuse: Fuse<WordEntry>, query: string): WordEntry[] {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const tokens = trimmed
    .toLowerCase()
    .split(/\s+/)
    .filter((t) => t.length >= 2 && !STOPWORDS.has(t));

  const scored = new Map<string, { item: WordEntry; hits: number; scoreSum: number }>();

  function record(results: { item: WordEntry; score?: number }[], weight: number) {
    for (const r of results) {
      const score = r.score ?? 0.5;
      const existing = scored.get(r.item.id);
      if (existing) {
        existing.hits += weight;
        existing.scoreSum += score;
      } else {
        scored.set(r.item.id, { item: r.item, hits: weight, scoreSum: score });
      }
    }
  }

  record(fuse.search(trimmed), 1.5);
  for (const token of tokens) {
    record(fuse.search(token), 1);
  }

  if (scored.size === 0 && tokens.length === 0) {
    record(fuse.search(trimmed), 1);
  }

  return [...scored.values()]
    .sort((a, b) => {
      if (b.hits !== a.hits) return b.hits - a.hits;
      return a.scoreSum / a.hits - b.scoreSum / b.hits;
    })
    .map((s) => s.item);
}
