"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { MenuIcon } from "@/components/icons";
import { LogoMark } from "@/components/icons/logo-mark";
import { LanguageSwitch } from "@/components/common/language-switch";
import { isActive, ownerNavGroups } from "./owner-nav";

/** Menu sheet for screens narrower than the sidebar breakpoint. */
export function MobileMenu({ gymName }: { gymName: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const t = useT();
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        aria-label={t("nav.openMenu")}
        className="inline-flex size-11 items-center justify-center rounded-full bg-ink text-on-dark transition-transform active:scale-95 lg:hidden"
      >
        <MenuIcon size={22} />
      </DialogTrigger>
      <DialogContent variant="drawer" closeLabel={t("common.close")} className="on-dark flex flex-col bg-ink text-on-dark">
        <DialogTitle className="flex items-center gap-3 text-lg font-bold">
          <LogoMark size={28} className="text-primary" />
          {gymName}
        </DialogTitle>
        <DialogDescription className="sr-only">{t("nav.main")}</DialogDescription>
        <nav aria-label={t("nav.main")} className="mt-6 flex flex-col gap-5">
          {ownerNavGroups.map((group) => (
            <div key={group.labelKey} className="flex flex-col gap-1.5">
              <p className="px-5 text-xs font-semibold text-on-dark-muted/70">{t(group.labelKey)}</p>
              {group.items.map((item) => {
                const active = isActive(item, pathname);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "flex h-14 items-center gap-4 rounded-full px-5 text-base font-semibold transition-colors",
                      active ? "bg-primary text-on-primary" : "text-on-dark-muted hover:bg-ink-raised hover:text-on-dark",
                    )}
                  >
                    <Icon size={24} filled={active} />
                    {t(item.labelKey)}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="mt-auto pt-8">
          <LanguageSwitch tone="dark" />
        </div>
      </DialogContent>
    </Dialog>
  );
}
