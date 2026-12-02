import { useSyncExternalStore } from "react";

/**
 * A tiny browser store for sample mode. Changes are kept in localStorage, so they survive a refresh and show up on every page.
 * Once Supabase is connected, replace each store with a server query and a server action.
 */
export function createLocalStore<T>(key: string, initial: T) {
  let cache = initial;
  let loaded = false;
  const listeners = new Set<() => void>();

  const read = () => {
    try {
      const raw = window.localStorage.getItem(key);
      cache = raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      cache = initial;
    }
  };
  const emit = () => listeners.forEach((l) => l());
  const onStorage = (e: StorageEvent) => {
    if (e.key !== key) return;
    read();
    emit();
  };

  const store = {
    getSnapshot() {
      if (!loaded && typeof window !== "undefined") {
        loaded = true;
        read();
      }
      return cache;
    },
    getServerSnapshot: () => initial,
    subscribe(listener: () => void) {
      listeners.add(listener);
      if (listeners.size === 1) window.addEventListener("storage", onStorage);
      return () => {
        listeners.delete(listener);
        if (listeners.size === 0) window.removeEventListener("storage", onStorage);
      };
    },
    set(next: T) {
      cache = next;
      loaded = true;
      try {
        window.localStorage.setItem(key, JSON.stringify(next));
      } catch {
        /* Storage can be full or blocked. The change still shows until the page reloads. */
      }
      emit();
    },
  };
  return { ...store, use: () => useSyncExternalStore(store.subscribe, store.getSnapshot, store.getServerSnapshot) };
}
