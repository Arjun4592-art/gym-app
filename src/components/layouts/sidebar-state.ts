"use client";

import { useCallback, useSyncExternalStore } from "react";

const KEY = "gym-sidebar";
const EVENT = "gym-sidebar-change";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  window.addEventListener("storage", onChange);
  return () => {
    window.removeEventListener(EVENT, onChange);
    window.removeEventListener("storage", onChange);
  };
}

const read = () => {
  try {
    return localStorage.getItem(KEY) !== "collapsed";
  } catch {
    return true;
  }
};

/** Whether the sidebar is expanded. Remembered between visits, and expanded on the server. */
export function useSidebarExpanded() {
  const expanded = useSyncExternalStore(subscribe, read, () => true);
  const toggle = useCallback(() => {
    try {
      localStorage.setItem(KEY, read() ? "collapsed" : "expanded");
    } catch {
      /* storage can be blocked; the sidebar then just keeps its current state */
    }
    window.dispatchEvent(new Event(EVENT));
  }, []);
  return [expanded, toggle] as const;
}
