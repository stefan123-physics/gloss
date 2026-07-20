"use client";

import { useCallback, useEffect, useState } from "react";

export function useLocalStorageSet(key: string) {
  const [items, setItems] = useState<Set<string>>(new Set());
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(key);
      // eslint-disable-next-line react-hooks/set-state-in-effect -- initial load from localStorage, a client-only external system
      if (raw) setItems(new Set(JSON.parse(raw)));
    } catch {
      // ignore malformed storage
    }
    setHydrated(true);
  }, [key]);

  useEffect(() => {
    if (!hydrated) return;
    window.localStorage.setItem(key, JSON.stringify([...items]));
  }, [items, hydrated, key]);

  const add = useCallback((id: string) => {
    setItems((prev) => (prev.has(id) ? prev : new Set(prev).add(id)));
  }, []);

  const toggle = useCallback((id: string) => {
    setItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const has = useCallback((id: string) => items.has(id), [items]);

  return { items, add, toggle, has, hydrated, count: items.size };
}
