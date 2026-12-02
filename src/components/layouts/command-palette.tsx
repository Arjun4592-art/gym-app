"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/cn";
import { CommandIcon, SearchIcon, UserPlusIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";
import { ownerNav } from "./owner-nav";

export type SearchableMember = { id: string; name: string; phone: string };
type Entry = { id: string; href: string; title: string; subtitle?: string; kind: "page" | "member"; icon?: React.ReactNode };

export function CommandPalette({ members, open, onOpenChange }: { members: SearchableMember[]; open: boolean; onOpenChange: (open: boolean) => void }) {
  const t = useT();
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [cursor, setCursor] = useState(0);
  const listRef = useRef<HTMLUListElement>(null);

  const entries = useMemo<Entry[]>(() => {
    const q = query.trim().toLowerCase();
    const digits = q.replace(/\D/g, "");
    const pages: Entry[] = [
      ...ownerNav.map((n) => ({ id: n.href, href: n.href, title: t(n.labelKey as MessageKey), kind: "page" as const, icon: <n.icon size={18} /> })),
      { id: "new-member", href: "/owner/members/new", title: t("nav.addMember"), kind: "page" as const, icon: <UserPlusIcon size={18} /> },
      { id: "new-staff", href: "/owner/staff/new", title: t("nav.addStaff"), kind: "page" as const, icon: <UserPlusIcon size={18} /> },
    ].filter((p) => !q || p.title.toLowerCase().includes(q));
    const found: Entry[] =
      q.length >= 2
        ? members
            .filter((m) => m.name.toLowerCase().includes(q) || (digits.length >= 2 && m.phone.replace(/\D/g, "").includes(digits)))
            .slice(0, 6)
            .map((m) => ({ id: m.id, href: `/owner/members/${m.id}`, title: m.name, subtitle: m.phone, kind: "member" as const }))
        : [];
    return [...found, ...pages].slice(0, 9);
  }, [members, query, t]);

  useEffect(() => {
    listRef.current?.querySelector<HTMLElement>("[data-active=true]")?.scrollIntoView({ block: "nearest" });
  }, [cursor]);

  function go(entry: Entry) {
    onOpenChange(false);
    router.push(entry.href);
  }

  function onKeyDown(event: React.KeyboardEvent) {
    if (event.key === "ArrowDown") { event.preventDefault(); setCursor((c) => Math.min(c + 1, entries.length - 1)); }
    if (event.key === "ArrowUp") { event.preventDefault(); setCursor((c) => Math.max(c - 1, 0)); }
    if (event.key === "Enter" && entries[cursor]) { event.preventDefault(); go(entries[cursor]); }
  }

  return (
    <Dialog open={open} onOpenChange={(next) => { onOpenChange(next); if (!next) { setQuery(""); setCursor(0); } }}>
      <DialogContent closeLabel={t("common.close")} className="p-0 md:top-[18%] md:-translate-y-0 md:p-0">
        <DialogTitle className="sr-only">{t("search.title")}</DialogTitle>
        <DialogDescription className="sr-only">{t("search.hint")}</DialogDescription>
        <div className="flex items-center gap-3 border-b border-subtle px-5 py-4 pr-16 transition-colors focus-within:bg-subtle/30">
          <SearchIcon size={20} className="shrink-0 text-muted" />
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setCursor(0); }}
            onKeyDown={onKeyDown}
            placeholder={t("search.placeholder")}
            aria-label={t("search.title")}
            style={{ outline: "none" }}
            className="h-8 w-full bg-transparent text-base placeholder:text-muted"
          />
        </div>
        <ul ref={listRef} className="max-h-[50dvh] overflow-y-auto p-2">
          {entries.length === 0 && <li className="px-4 py-8 text-center text-sm text-muted">{t("search.empty")}</li>}
          {entries.map((e, i) => (
            <li key={e.id} data-active={i === cursor}>
              <button
                type="button"
                onClick={() => go(e)}
                onPointerMove={() => setCursor(i)}
                className={cn("flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left transition-colors", i === cursor ? "bg-subtle/70" : "")}
              >
                {e.kind === "member" ? <Avatar name={e.title} size="sm" /> : <span className="inline-flex size-9 items-center justify-center rounded-full bg-ink text-primary">{e.icon}</span>}
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-semibold">{e.title}</span>
                  {e.subtitle && <span className="block text-xs text-muted">{e.subtitle}</span>}
                </span>
                <span className="text-xs text-muted">{e.kind === "member" ? t("search.member") : t("search.page")}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="flex items-center gap-2 border-t border-subtle px-5 py-3 text-xs text-muted">
          <CommandIcon size={14} /> {t("search.keys")}
        </p>
      </DialogContent>
    </Dialog>
  );
}
