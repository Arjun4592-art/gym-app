import { useSyncExternalStore } from "react";

/**
 * Demo videos and GIFs for exercises. Files are kept in this browser (IndexedDB) in sample mode.
 * With the backend connected, upload to cloud storage instead and keep only the file address on the exercise.
 */

export const MEDIA_MAX_BYTES = 20 * 1024 * 1024;
export const MEDIA_ACCEPT = "image/gif,image/png,image/jpeg,image/webp,video/mp4,video/webm";
const allowed = new Set(MEDIA_ACCEPT.split(","));

export type ExerciseMedia = { url: string; kind: "image" | "video"; name: string };
export type MediaCheck = "ok" | "type" | "size";

export const IMAGE_ACCEPT = "image/gif,image/png,image/jpeg,image/webp";
export const IMAGE_MAX_BYTES = 5 * 1024 * 1024;

type CheckOptions = { imagesOnly?: boolean; maxBytes?: number };

export function checkMediaFile(file: File, { imagesOnly = false, maxBytes = MEDIA_MAX_BYTES }: CheckOptions = {}): MediaCheck {
  const ok = imagesOnly ? IMAGE_ACCEPT.split(",").includes(file.type) : allowed.has(file.type);
  return !ok ? "type" : file.size > maxBytes ? "size" : "ok";
}

const DB_NAME = "gym-sample-media";
const STORE = "media";
type Row = { id: string; blob: Blob; type: string; name: string };

const cache = new Map<string, ExerciseMedia>();
const listeners = new Set<() => void>();
let loading: Promise<void> | null = null;
const emit = () => listeners.forEach((l) => l());

const openDb = () =>
  new Promise<IDBDatabase>((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id" });
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });

const run = async <T>(mode: IDBTransactionMode, work: (store: IDBObjectStore) => IDBRequest<T>) => {
  const db = await openDb();
  return new Promise<T>((resolve, reject) => {
    const req = work(db.transaction(STORE, mode).objectStore(STORE));
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
};

const toMedia = (row: Row): ExerciseMedia => ({ url: URL.createObjectURL(row.blob), kind: row.type.startsWith("video/") ? "video" : "image", name: row.name });

function ensureLoaded() {
  if (loading || typeof indexedDB === "undefined") return;
  loading = run<Row[]>("readonly", (s) => s.getAll())
    .then((rows) => {
      for (const row of rows) cache.set(row.id, toMedia(row));
      emit();
    })
    .catch(() => {});
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  ensureLoaded();
  return () => listeners.delete(listener);
}

/** The demo file for an exercise, or null. */
export const useMedia = (exerciseId: string) =>
  useSyncExternalStore(subscribe, () => cache.get(exerciseId) ?? null, () => null);

export async function saveMedia(exerciseId: string, file: File) {
  await run("readwrite", (s) => s.put({ id: exerciseId, blob: file, type: file.type, name: file.name } satisfies Row));
  const previous = cache.get(exerciseId);
  if (previous) URL.revokeObjectURL(previous.url);
  cache.set(exerciseId, toMedia({ id: exerciseId, blob: file, type: file.type, name: file.name }));
  emit();
}

export async function removeMedia(exerciseId: string) {
  await run("readwrite", (s) => s.delete(exerciseId));
  const previous = cache.get(exerciseId);
  if (previous) URL.revokeObjectURL(previous.url);
  cache.delete(exerciseId);
  emit();
}

/** Older names, kept so exercise screens read naturally. */
export const useExerciseMedia = useMedia;
export const saveExerciseMedia = saveMedia;
export const removeExerciseMedia = removeMedia;
