"use client";

import { useEffect, useState } from "react";
import type { OwnerContext } from "@/data/sample-gym";
import type { NotificationAlert } from "@/types/notification";
import { CommandPalette, type SearchableMember } from "./command-palette";
import { Sidebar } from "./sidebar";
import { useSidebarExpanded } from "./sidebar-state";
import { Topbar } from "./topbar";

type OwnerShellProps = {
  owner: OwnerContext;
  alerts: NotificationAlert[];
  searchIndex: SearchableMember[];
  children: React.ReactNode;
};

/** Owner layout: collapsible rail on desktop, top bar with search and alerts, and a menu sheet on phones. */
export function OwnerShell({ owner, alerts, searchIndex, children }: OwnerShellProps) {
  const [expanded, toggle] = useSidebarExpanded();
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen((open) => !open);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="min-h-dvh" style={{ "--shell-pad": expanded ? "280px" : "108px" } as React.CSSProperties}>
      <Sidebar expanded={expanded} onToggle={toggle} owner={owner} />
      <div className="transition-[padding] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)] lg:pl-(--shell-pad)">
        <Topbar gymName={owner.gymName} alerts={alerts} onSearch={() => setSearchOpen(true)} />
        <main className="mx-auto w-full max-w-[1200px] px-4 pb-24 pt-2 sm:px-8 lg:px-12">{children}</main>
      </div>
      <CommandPalette members={searchIndex} open={searchOpen} onOpenChange={setSearchOpen} />
    </div>
  );
}
