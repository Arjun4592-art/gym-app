import { machines as seed } from "@/data/sample-machines";
import { createLocalStore } from "@/lib/local-store";
import type { BodyPart, Machine } from "@/types/content";

const store = createLocalStore<Machine[]>("gym-sample.machines.v1", seed);

export const useMachines = store.use;

export const machineActions = {
  add(input: { name: string; count: number; bodyParts: BodyPart[] }) {
    const list = store.getSnapshot();
    store.set([...list, { id: `mc-${Date.now().toString(36)}`, ...input }]);
  },
  setCount(id: string, count: number) {
    store.set(store.getSnapshot().map((m) => (m.id === id ? { ...m, count: Math.max(1, Math.min(99, count)) } : m)));
  },
  remove(id: string) {
    store.set(store.getSnapshot().filter((m) => m.id !== id));
  },
};
