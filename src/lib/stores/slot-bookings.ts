import { createLocalStore } from "@/lib/local-store";

/** The hour (0 to 23) each member picked for today's workout, keyed by member id. */
const store = createLocalStore<Record<string, number>>("gym-sample.slot-bookings.v1", {});

export const useSlotBookings = store.use;
export const slotActions = {
  set(memberId: string, hour: number) {
    store.set({ ...store.getSnapshot(), [memberId]: hour });
  },
  clear(memberId: string) {
    const next = { ...store.getSnapshot() };
    delete next[memberId];
    store.set(next);
  },
};
