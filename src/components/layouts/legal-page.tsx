"use client";

import Link from "next/link";
import { LanguageSwitch } from "@/components/common/language-switch";
import { ArrowLeftIcon } from "@/components/icons";
import { useT } from "@/lib/i18n/locale-provider";
import type { MessageKey } from "@/lib/i18n/messages";

type Props = { kind: "privacy" | "terms" };
const sections = ["s1", "s2", "s3", "s4", "s5"] as const;

/** Public page for the privacy policy and terms. Written in both languages and switchable. */
export function LegalPage({ kind }: Props) {
  const t = useT();
  return (
    <main className="mx-auto w-full max-w-2xl px-4 py-8 sm:px-8 md:py-14">
      <div className="flex items-center justify-between gap-4">
        <Link href="/login" className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition-colors hover:text-foreground"><ArrowLeftIcon size={18} />{t("legal.back")}</Link>
        <LanguageSwitch />
      </div>
      <h1 className="mt-8 text-[32px] font-bold leading-tight tracking-tight md:text-[40px]">{t(kind === "privacy" ? "legal.privacyTitle" : "legal.termsTitle")}</h1>
      <p className="mt-2 text-sm text-muted">{t("legal.updated", { date: "28 Nov 2026" })}</p>
      <div className="mt-8 flex flex-col gap-6">
        {sections.map((s) => (
          <section key={s}>
            <h2 className="text-lg font-bold">{t(`legal.${kind}.${s}.title` as MessageKey)}</h2>
            <p className="mt-2 text-base text-muted">{t(`legal.${kind}.${s}.body` as MessageKey)}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
