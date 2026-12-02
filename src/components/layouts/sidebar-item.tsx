"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { cn } from "@/lib/cn";
import { spring } from "@/lib/motion";
import { useT } from "@/lib/i18n/locale-provider";
import { isActive, type NavItem } from "./owner-nav";

type SidebarItemProps = { item: NavItem; pathname: string; expanded: boolean };

/** One nav link. A lime pill slides between items, and a label tooltip appears when the rail is collapsed. */
export function SidebarItem({ item, pathname, expanded }: SidebarItemProps) {
  const t = useT();
  const active = isActive(item, pathname);
  const Icon = item.icon;
  const label = t(item.labelKey);
  return (
    <Link
      href={item.href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className={cn(
        "group relative flex h-11 items-center rounded-full transition-colors duration-200",
        expanded ? "w-full gap-3.5 px-3.5" : "w-11 justify-center",
        active ? "text-on-primary" : "text-on-dark-muted hover:text-on-dark",
      )}
    >
      {active && <motion.span layoutId="nav-pill" transition={spring} className="absolute inset-0 rounded-full bg-primary" />}
      {!active && <span className="absolute inset-0 rounded-full bg-ink-raised opacity-0 transition-opacity duration-200 group-hover:opacity-100" />}
      <Icon size={22} filled={active} className="relative shrink-0 transition-transform duration-200 group-hover:scale-110 group-active:scale-95" />
      {expanded && <span className="relative truncate text-[15px] font-semibold">{label}</span>}
      {!expanded && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-full z-10 ml-4 -translate-x-1 whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-xs font-semibold text-on-dark opacity-0 shadow-float ring-1 ring-on-dark/10 transition-all duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
        >
          {label}
        </span>
      )}
    </Link>
  );
}
