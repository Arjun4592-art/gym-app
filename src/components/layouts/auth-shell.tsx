"use client";

import { LanguageSwitch } from "@/components/common/language-switch";
import { LogoMark } from "@/components/icons/logo-mark";
import { useT } from "@/lib/i18n/locale-provider";

/** Login and account screens: a dark brand panel beside the form on desktop, stacked on phones. */
export function AuthShell({ children }: { children: React.ReactNode }) {
  const t = useT();
  return (
    <div className="grid min-h-dvh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="on-dark relative flex flex-col justify-between gap-10 overflow-hidden bg-ink px-6 py-8 text-on-dark sm:px-10 lg:px-14 lg:py-12">
        <div aria-hidden="true" className="hero-glow pointer-events-none absolute -right-20 -top-24 size-[420px] rounded-full bg-primary/25 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-32 left-1/4 size-[300px] rounded-full bg-chart-yellow/10 blur-[100px]" />
        <div className="relative flex items-center justify-between gap-4">
          <span className="flex items-center gap-3 text-primary">
            <span className="flex size-11 items-center justify-center rounded-2xl bg-primary/10"><LogoMark size={26} /></span>
          </span>
          <LanguageSwitch tone="dark" className="lg:hidden" />
        </div>
        <div className="relative">
          <h2 className="text-3xl font-bold leading-tight tracking-tight md:text-5xl">{t("auth.tagline")}</h2>
          <p className="mt-3 max-w-md text-base text-on-dark-muted">{t("auth.taglineSub")}</p>
        </div>
      </aside>
      <main className="relative flex items-center justify-center px-4 py-10 sm:px-8">
        <LanguageSwitch className="absolute right-6 top-6 hidden lg:inline-flex" />
        <div className="w-full max-w-md">{children}</div>
      </main>
    </div>
  );
}
