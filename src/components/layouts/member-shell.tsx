"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";
import { LanguageSwitch } from "@/components/common/language-switch";
import { LogoutIcon } from "@/components/icons";
import { LogoMark } from "@/components/icons/logo-mark";
import { Avatar } from "@/components/ui/avatar";
import { cn } from "@/lib/cn";
import { useT } from "@/lib/i18n/locale-provider";
import { spring } from "@/lib/motion";
import { isMemberActive, memberNav } from "./member-nav";

type MemberShellProps = { memberName: string; gymName: string; children: React.ReactNode };

/**
 * Member layout, built phone first. Phones get a slim header and a floating bottom bar.
 * From tablet width up, the same links move into a dark sidebar on the left, like the owner side.
 */
export function MemberShell({ memberName, gymName, children }: MemberShellProps) {
  const t = useT();
  const pathname = usePathname();
  return (
    <div className="min-h-dvh">
      <aside className="on-dark fixed bottom-4 left-4 top-4 z-30 hidden w-[248px] flex-col rounded-shell bg-ink px-3 py-5 text-on-dark shadow-float ring-1 ring-on-dark/5 md:flex">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden rounded-t-shell [mask-image:linear-gradient(to_bottom,black,transparent)]">
          <div className="hero-glow absolute -left-10 -top-20 size-48 rounded-full bg-primary/20 blur-[60px]" />
        </div>
        <Link href="/member" aria-label={t("memberNav.home")} className="relative flex items-center gap-3 pl-1.5 text-primary">
          <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10"><LogoMark size={26} /></span>
          <span className="min-w-0 leading-tight text-on-dark">
            <span className="block truncate text-[15px] font-bold">{gymName}</span>
            <span className="block text-xs text-on-dark-muted">{t("memberNav.role")}</span>
          </span>
        </Link>
        <nav aria-label={t("memberNav.main")} className="relative mt-8 flex flex-col gap-1.5">
          {memberNav.map((item) => {
            const active = isMemberActive(item, pathname);
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn("group relative flex h-12 items-center gap-3.5 rounded-full px-3.5 transition-colors duration-200", active ? "text-on-primary" : "text-on-dark-muted hover:text-on-dark")}
              >
                {active && <motion.span layoutId="member-side-pill" transition={spring} className="absolute inset-0 rounded-full bg-primary" />}
                {!active && <span className="absolute inset-0 rounded-full bg-ink-raised opacity-0 transition-opacity duration-200 group-hover:opacity-100" />}
                <Icon size={22} filled={active} className="relative shrink-0 transition-transform duration-200 group-hover:scale-110 group-active:scale-95" />
                <span className="relative truncate text-[15px] font-semibold">{t(item.labelKey)}</span>
              </Link>
            );
          })}
        </nav>
        <div className="relative mt-auto flex flex-col gap-3">
          <LanguageSwitch tone="dark" className="self-start" />
          <div className="flex items-center gap-3 rounded-full bg-ink-raised p-1.5 pr-3">
            <Link href="/member/profile" aria-label={t("memberNav.profile")}><Avatar name={memberName} size="md" /></Link>
            <div className="min-w-0 flex-1 leading-tight">
              <p className="truncate text-sm font-semibold">{memberName}</p>
              <p className="truncate text-xs text-on-dark-muted">{t("memberNav.role")}</p>
            </div>
            <Link href="/login" aria-label={t("memberNav.logout")} className="inline-flex size-9 items-center justify-center rounded-full text-on-dark-muted transition-colors hover:bg-ink hover:text-on-dark">
              <LogoutIcon size={18} />
            </Link>
          </div>
        </div>
      </aside>

      <div className="md:pl-[280px]">
        <header className="sticky top-0 z-30 bg-background/85 backdrop-blur-md md:hidden">
          <div className="flex h-16 items-center gap-3 px-4 sm:px-8">
            <Link href="/member" className="flex items-center gap-3">
              <span className="flex size-10 items-center justify-center rounded-2xl bg-ink text-primary"><LogoMark size={22} /></span>
              <span className="text-base font-bold tracking-tight">{gymName}</span>
            </Link>
            <div className="ml-auto flex items-center gap-3">
              <LanguageSwitch className="hidden sm:inline-flex" />
              <Link href="/member/profile" aria-label={t("memberNav.profile")}><Avatar name={memberName} size="sm" /></Link>
            </div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-[960px] px-4 pb-32 pt-4 sm:px-8 md:px-10 md:pb-16 md:pt-10">{children}</main>
      </div>

      <nav aria-label={t("memberNav.main")} className="fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-30 mx-auto flex max-w-md items-center justify-between rounded-full bg-ink p-1.5 shadow-float md:hidden">
        {memberNav.map((item) => {
          const active = isMemberActive(item, pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              aria-label={t(item.labelKey)}
              className={cn("relative flex h-12 items-center justify-center gap-2 rounded-full transition-colors", active ? "px-4 text-on-primary" : "w-12 text-on-dark-muted")}
            >
              {active && <motion.span layoutId="member-bottom-pill" transition={spring} className="absolute inset-0 rounded-full bg-primary" />}
              <Icon size={22} filled={active} className="relative shrink-0" />
              {active && <span className="relative text-sm font-semibold">{t(item.labelKey)}</span>}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}
