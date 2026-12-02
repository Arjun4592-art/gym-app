"use client";

import { useT } from "@/lib/i18n/locale-provider";
import { SearchIcon } from "@/components/icons";
import { LogoMark } from "@/components/icons/logo-mark";
import { LanguageSwitch } from "@/components/common/language-switch";
import type { NotificationAlert } from "@/types/notification";
import { MobileMenu } from "./mobile-menu";
import { NotificationsMenu } from "./notifications-menu";

type TopbarProps = { gymName: string; alerts: NotificationAlert[]; onSearch: () => void };

export function Topbar({ gymName, alerts, onSearch }: TopbarProps) {
  const t = useT();
  return (
    <header className="flex items-center justify-between gap-3 px-4 py-4 sm:px-8 lg:px-12 lg:py-6">
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <MobileMenu gymName={gymName} />
        <LogoMark size={26} className="text-ink lg:hidden" />
        <button
          type="button"
          onClick={onSearch}
          aria-label={t("nav.searchMembers")}
          className="group ml-auto hidden h-12 w-full max-w-sm items-center gap-3 rounded-full bg-card px-5 text-left text-sm text-muted ring-1 ring-ink/[0.05] transition-[background-color,box-shadow] hover:bg-card hover:ring-ink/15 lg:ml-0 lg:flex"
        >
          <SearchIcon size={18} />
          <span className="flex-1">{t("search.placeholder")}</span>
          <kbd className="rounded-lg bg-subtle px-2 py-1 text-xs font-semibold text-muted">Ctrl K</kbd>
        </button>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onSearch}
          aria-label={t("nav.searchMembers")}
          className="inline-flex size-11 items-center justify-center rounded-full bg-card ring-1 ring-ink/[0.05] transition-[background-color,transform] hover:bg-subtle active:scale-95 lg:hidden"
        >
          <SearchIcon size={20} />
        </button>
        <LanguageSwitch className="hidden sm:inline-flex" />
        <NotificationsMenu alerts={alerts} />
      </div>
    </header>
  );
}
