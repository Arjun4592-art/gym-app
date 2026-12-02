import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** False while rendering on the server and during hydration, true afterwards. Lets a page wait for browser-only data. */
export const useMounted = () => useSyncExternalStore(subscribe, () => true, () => false);
