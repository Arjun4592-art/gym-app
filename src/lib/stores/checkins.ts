import { createLocalStore } from "@/lib/local-store";
import type { AppCheckIn } from "@/types/content";

const store = createLocalStore<AppCheckIn[]>("gym-sample.checkins.v1", []);

/** Check-ins made from members' phones, newest first. Only the latest 40 are kept so browser storage does not fill up with photos. */
export const useCheckIns = store.use;
export const checkInActions = {
  add(entry: AppCheckIn) {
    store.set([entry, ...store.getSnapshot()].slice(0, 40));
  },
};
