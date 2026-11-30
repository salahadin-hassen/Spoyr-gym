"use client";

import { useCallback, useRef, useSyncExternalStore } from "react";

/**
 * Per-device preferences kept in localStorage (theme lives in ui/theme.tsx).
 * Every read and write is guarded: private windows and blocked storage fall
 * back to the default for this visit. Hooks on the same key stay in sync
 * across components and tabs.
 */
const EVENT = "pulse-preference";
const PREFIX = "pulse-pref:";

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    return raw === null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

/** Snapshots must be referentially stable, so cache by raw string. */
const cache = new Map<string, { raw: string | null; value: unknown }>();

function snapshot<T>(key: string, fallback: T): T {
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(PREFIX + key);
  } catch {
    /* ignore */
  }
  const hit = cache.get(key);
  if (hit && hit.raw === raw) return hit.value as T;
  const value = raw === null ? fallback : read(key, fallback);
  cache.set(key, { raw, value });
  return value;
}

function subscribe(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}

export function usePreference<T>(key: string, initial: T) {
  // Callers often pass literals ([] / {}); pin the first one so snapshots stay stable.
  const fallback = useRef(initial).current;
  const value = useSyncExternalStore(
    subscribe,
    () => snapshot(key, fallback),
    () => fallback,
  );
  const set = useCallback(
    (next: T | ((prev: T) => T)) => {
      const resolved = typeof next === "function" ? (next as (p: T) => T)(read(key, fallback)) : next;
      try {
        localStorage.setItem(PREFIX + key, JSON.stringify(resolved));
      } catch {
        /* storage unavailable: change lasts until reload */
        cache.set(key, { raw: JSON.stringify(resolved), value: resolved });
      }
      window.dispatchEvent(new Event(EVENT));
    },
    [key, fallback],
  );
  return [value, set] as const;
}
