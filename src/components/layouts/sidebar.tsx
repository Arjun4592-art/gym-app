"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "motion/react";
import { Avatar } from "@/components/ui/avatar";
import { LogoutIcon, PanelLeftIcon } from "@/components/icons";
import { LogoMark } from "@/components/icons/logo-mark";
import { useT } from "@/lib/i18n/locale-provider";
import { ease } from "@/lib/motion";
import { cn } from "@/lib/cn";
import type { OwnerContext } from "@/data/sample-gym";
import { ownerNavGroups } from "./owner-nav";
import { SidebarItem } from "./sidebar-item";

type SidebarProps = { expanded: boolean; onToggle: () => void; owner: OwnerContext };

/** Floating dark rail. It collapses to icons only, and the page content follows its width. */
export function Sidebar({ expanded, onToggle, owner }: SidebarProps) {
  const pathname = usePathname();
  const t = useT();
  return (
    <motion.aside
      initial={false}
      animate={{ width: expanded ? 248 : 76 }}
      transition={{ duration: 0.4, ease: ease.out }}
      className="on-dark fixed bottom-4 left-4 top-4 z-30 text-on-dark hidden flex-col rounded-shell bg-ink px-3 py-5 shadow-float ring-1 ring-on-dark/5 lg:flex"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden rounded-t-shell [mask-image:linear-gradient(to_bottom,black,transparent)]">
        <div className="hero-glow absolute -left-10 -top-20 size-48 rounded-full bg-primary/20 blur-[60px]" />
      </div>

      <div className={cn("relative flex items-center", expanded ? "justify-between pl-1.5" : "justify-center")}>
        <Link href="/owner" aria-label={t("nav.dashboard")} className="flex items-center gap-3 text-primary">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10"><LogoMark size={26} /></span>
          {expanded && (
            <span className="min-w-0 leading-tight text-on-dark">
              <span className="block truncate text-[15px] font-bold">{owner.gymName}</span>
              <span className="block text-xs text-on-dark-muted">{t("nav.ownerRole")}</span>
            </span>
          )}
        </Link>
      </div>

      <nav aria-label={t("nav.main")} className="relative mt-4 flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto overscroll-contain pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {ownerNavGroups.map((group, index) => (
          <div key={group.labelKey} className={cn("flex flex-col gap-1", !expanded && "items-center")}>
            {expanded ? (
              <p className="mb-1 px-3.5 text-xs font-semibold text-on-dark-muted/70">{t(group.labelKey)}</p>
            ) : (
              index > 0 && <span aria-hidden="true" className="mb-1 h-px w-6 bg-on-dark/10" />
            )}
            {group.items.map((item) => (
              <SidebarItem key={item.href} item={item} pathname={pathname} expanded={expanded} />
            ))}
          </div>
        ))}
      </nav>

      <div className={cn("relative flex flex-col gap-2 pt-2", !expanded && "items-center")}>
        <button
          type="button"
          onClick={onToggle}
          aria-label={expanded ? t("nav.collapse") : t("nav.expand")}
          aria-expanded={expanded}
          className={cn(
            "group relative flex h-12 items-center rounded-full text-on-dark-muted transition-colors hover:bg-ink-raised hover:text-on-dark",
            expanded ? "w-full gap-3.5 px-3.5" : "w-12 justify-center",
          )}
        >
          <PanelLeftIcon size={22} className={cn("shrink-0 transition-transform duration-300", !expanded && "rotate-180")} />
          {expanded && <span className="text-[15px] font-semibold">{t("nav.collapse")}</span>}
        </button>
        <div className={cn("flex items-center rounded-full bg-ink-raised p-1.5", expanded ? "gap-3 pr-3" : "justify-center")}>
          <Avatar name={owner.name} size="md" />
          {expanded && (
            <>
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-sm font-semibold">{owner.name}</p>
                <p className="truncate text-xs text-on-dark-muted">{t("nav.ownerRole")}</p>
              </div>
              <Link href="/login" aria-label={t("nav.logout")} className="inline-flex size-9 items-center justify-center rounded-full text-on-dark-muted transition-colors hover:bg-ink hover:text-on-dark">
                <LogoutIcon size={18} />
              </Link>
            </>
          )}
        </div>
      </div>
    </motion.aside>
  );
}
